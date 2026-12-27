import React, { useEffect, useState } from 'react';
import { useAuth, useSignIn, useSignUp } from '@clerk/react';
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Mail,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { api, setAuthTokenProvider } from '../lib/api';
import type { UserProfile } from '../types/course';
import type { AuthMode } from './AuthAndCheckoutModals';

interface ClerkAuthFormProps {
  initialMode?: AuthMode;
  onSuccess: (user: UserProfile) => void;
  contextMessage?: string;
}

type SignInMethod = 'email_code' | 'password';
type PendingOtpKind = 'signup_verify' | 'signin_email_code' | 'signin_mfa_email';

function formatClerkError(err: unknown, fallback: string): string {
  if (err && typeof err === 'object') {
    const maybe = err as { longMessage?: string; message?: string; errors?: Array<{ longMessage?: string; message?: string }> };
    if (maybe.longMessage) return maybe.longMessage;
    if (maybe.message) return maybe.message;
    if (Array.isArray(maybe.errors) && maybe.errors.length > 0) {
      return maybe.errors[0].longMessage || maybe.errors[0].message || fallback;
    }
  }
  return fallback;
}

export const ClerkAuthFormContent: React.FC<ClerkAuthFormProps> = ({
  initialMode = 'register',
  onSuccess,
  contextMessage,
}) => {
  const { signIn, fetchStatus: signInFetchStatus } = useSignIn();
  const { signUp, fetchStatus: signUpFetchStatus } = useSignUp();
  const { getToken } = useAuth();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [signInMethod, setSignInMethod] = useState<SignInMethod>('email_code');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [pendingOtp, setPendingOtp] = useState<PendingOtpKind | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isBusy = submitting || signInFetchStatus === 'fetching' || signUpFetchStatus === 'fetching';

  useEffect(() => {
    setMode(initialMode);
    setPendingOtp(null);
    setOtpCode('');
    setPassword('');
    setError(null);
    setResendNotice(null);
  }, [initialMode]);

  const switchMode = async (next: AuthMode) => {
    setMode(next);
    setPendingOtp(null);
    setOtpCode('');
    setPassword('');
    setError(null);
    setResendNotice(null);
    try {
      await Promise.allSettled([signIn.reset(), signUp.reset()]);
    } catch {
      // Ignore reset errors if idle
    }
  };

  const switchSignInMethod = async (next: SignInMethod) => {
    setSignInMethod(next);
    setPendingOtp(null);
    setOtpCode('');
    setError(null);
    setResendNotice(null);
    try {
      await signIn.reset();
    } catch {
      // Ignore reset errors
    }
  };

  const syncWorkspaceSession = async () => {
    setAuthTokenProvider(() => getToken());
    for (let attempt = 0; attempt < 6; attempt++) {
      const me = await api.getMe();
      if (me.user) {
        onSuccess(me.user);
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    throw new Error('Signed in with Clerk, but your course session is still warming up. Please try once more.');
  };

  const handlePrimarySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResendNotice(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      // 1. REGISTER FLOW (Full Name + Email + Password ONLY)
      if (mode === 'register') {
        const cleanName = name.trim();
        if (cleanName.length < 2) {
          setError('Please enter your full name.');
          return;
        }
        if (password.length < 8) {
          setError('Password must be at least 8 characters long.');
          return;
        }

        const nameParts = cleanName.split(/\s+/);
        const firstName = nameParts[0] || cleanName;
        const lastName = nameParts.slice(1).join(' ') || undefined;

        const { error: createErr } = await signUp.password({
          firstName,
          ...(lastName ? { lastName } : {}),
          emailAddress: cleanEmail,
          password,
        });

        if (createErr) {
          setError(formatClerkError(createErr, 'Unable to create your account. Please check your details.'));
          return;
        }

        if (signUp.status === 'complete') {
          const { error: finErr } = await signUp.finalize();
          if (finErr) {
            setError(formatClerkError(finErr, 'Account created, but session could not start. Please sign in.'));
            return;
          }
          await syncWorkspaceSession();
          return;
        }

        // Send email verification code to confirm the new account
        const { error: sendErr } = await signUp.verifications.sendEmailCode();
        if (sendErr) {
          setError(formatClerkError(sendErr, 'Could not send email verification code. Please try again.'));
          return;
        }

        setPendingOtp('signup_verify');
        setOtpCode('');
        return;
      }

      // 2. SIGN IN FLOW — PASSWORDLESS 6-DIGIT EMAIL CODE
      if (signInMethod === 'email_code') {
        const { error: sendErr } = await signIn.emailCode.sendCode({
          emailAddress: cleanEmail,
        });

        if (sendErr) {
          setError(
            formatClerkError(
              sendErr,
              'Could not send a login code to this email. Make sure you have registered first or try Password sign-in.',
            ),
          );
          return;
        }

        setPendingOtp('signin_email_code');
        setOtpCode('');
        return;
      }

      // 3. SIGN IN FLOW — EMAIL & PASSWORD
      if (!password) {
        setError('Please enter your password.');
        return;
      }

      const { error: passErr } = await signIn.password({
        emailAddress: cleanEmail,
        password,
      });

      if (passErr) {
        setError(formatClerkError(passErr, 'Invalid email or password. Please try again.'));
        return;
      }

      if (signIn.status === 'complete') {
        const { error: finErr } = await signIn.finalize();
        if (finErr) {
          setError(formatClerkError(finErr, 'Could not finalize sign-in session. Please try again.'));
          return;
        }
        await syncWorkspaceSession();
        return;
      }

      if (signIn.status === 'needs_second_factor' || signIn.status === 'needs_client_trust') {
        const { error: mfaErr } = await signIn.mfa.sendEmailCode();
        if (mfaErr) {
          setError(
            formatClerkError(
              mfaErr,
              'Additional email verification is required. Please try signing in with Email Code.',
            ),
          );
          return;
        }
        setPendingOtp('signin_mfa_email');
        setOtpCode('');
        return;
      }

      setError('Sign-in needs one more step. Please try the Email Code option.');
    } catch (err) {
      setError(formatClerkError(err, 'Authentication failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingOtp) return;

    const cleanCode = otpCode.replace(/\s+/g, '');
    if (cleanCode.length < 4) {
      setError('Enter the 6-digit verification code sent to your email.');
      return;
    }

    setError(null);
    setResendNotice(null);
    setSubmitting(true);
    try {
      if (pendingOtp === 'signup_verify') {
        const { error: verifyErr } = await signUp.verifications.verifyEmailCode({ code: cleanCode });
        if (verifyErr) {
          setError(formatClerkError(verifyErr, 'Invalid or expired code. Please check your inbox and try again.'));
          return;
        }
        if (signUp.status === 'complete') {
          const { error: finErr } = await signUp.finalize();
          if (finErr) {
            setError(formatClerkError(finErr, 'Email verified, but session activation failed. Please sign in.'));
            return;
          }
          await syncWorkspaceSession();
          return;
        }
        setError('Email verified, but registration requires one more field. Please check your details.');
        return;
      }

      if (pendingOtp === 'signin_email_code') {
        const { error: verifyErr } = await signIn.emailCode.verifyCode({ code: cleanCode });
        if (verifyErr) {
          setError(formatClerkError(verifyErr, 'Invalid or expired code. Please check your email and try again.'));
          return;
        }
        if (signIn.status === 'complete') {
          const { error: finErr } = await signIn.finalize();
          if (finErr) {
            setError(formatClerkError(finErr, 'Code verified, but could not start session. Please try again.'));
            return;
          }
          await syncWorkspaceSession();
          return;
        }
        setError('Could not complete passwordless sign-in. Please request a fresh code.');
        return;
      }

      // Second factor / device trust email verification
      const { error: mfaVerifyErr } = await signIn.mfa.verifyEmailCode({ code: cleanCode });
      if (mfaVerifyErr) {
        setError(formatClerkError(mfaVerifyErr, 'Invalid verification code. Please try again.'));
        return;
      }
      if (signIn.status === 'complete') {
        const { error: finErr } = await signIn.finalize();
        if (finErr) {
          setError(formatClerkError(finErr, 'Could not complete sign-in. Please try again.'));
          return;
        }
        await syncWorkspaceSession();
        return;
      }
      setError('Verification could not be completed. Please try again.');
    } catch (err) {
      setError(formatClerkError(err, 'Verification failed. Please check the code and try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    if (!pendingOtp || resending) return;
    setError(null);
    setResendNotice(null);
    setResending(true);
    try {
      let resendErr: unknown = null;
      if (pendingOtp === 'signup_verify') {
        const res = await signUp.verifications.sendEmailCode();
        resendErr = res.error;
      } else if (pendingOtp === 'signin_email_code') {
        const res = await signIn.emailCode.sendCode();
        resendErr = res.error;
      } else {
        const res = await signIn.mfa.sendEmailCode();
        resendErr = res.error;
      }

      if (resendErr) {
        setError(formatClerkError(resendErr, 'Could not resend code right now. Please wait a moment.'));
      } else {
        setResendNotice('A fresh 6-digit code has been sent to your email.');
      }
    } catch (err) {
      setError(formatClerkError(err, 'Could not resend code. Please wait a moment and try again.'));
    } finally {
      setResending(false);
    }
  };

  // STEP 2: 6-DIGIT EMAIL VERIFICATION CODE SCREEN
  if (pendingOtp) {
    const isSignUpVerify = pendingOtp === 'signup_verify';
    return (
      <div className="space-y-5 sm:space-y-6 animate-fade-rise">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D9AE5F]">
            {isSignUpVerify ? 'Verify Your Email' : 'Passwordless Sign-In Code'}
          </p>
          <h2 className="font-display text-xl sm:text-3xl font-semibold text-white mt-1.5 tracking-tight">
            Check your inbox
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
            Enter the 6-digit code sent to{' '}
            <strong className="text-white font-medium">{email.trim().toLowerCase()}</strong> to{' '}
            {isSignUpVerify ? 'complete your registration' : 'sign in instantly'}.
          </p>
        </div>

        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
              6-Digit Code
            </label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              required
              maxLength={8}
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="123456"
              className="w-full rounded-xl border border-white/15 bg-[#07090D]/90 px-4 py-3.5 text-center font-mono text-xl tracking-[0.38em] tabular-nums text-white placeholder:text-slate-600 focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>

          {resendNotice && (
            <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/35 px-4 py-2.5 text-xs text-emerald-200">
              {resendNotice}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-400/35 bg-rose-950/40 px-4 py-3 text-xs text-rose-200 leading-relaxed">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isBusy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] disabled:opacity-60 text-[#07090D] font-semibold text-sm py-3.5 px-5 transition-colors cursor-pointer"
          >
            {isBusy ? (
              'Verifying code...'
            ) : (
              <>
                <span>{isSignUpVerify ? 'Verify Email & Enter Course' : 'Verify Code & Sign In'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </>
            )}
          </button>
        </form>

        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={async () => {
              setPendingOtp(null);
              setOtpCode('');
              setError(null);
              setResendNotice(null);
              await Promise.allSettled([signIn.reset(), signUp.reset()]);
            }}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#E8C276] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Change email
          </button>

          <button
            type="button"
            disabled={resending}
            onClick={handleResendCode}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E8C276] hover:underline disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${resending ? 'animate-spin' : ''}`} />
            {resending ? 'Sending...' : 'Resend code'}
          </button>
        </div>
      </div>
    );
  }

  // STEP 1: REGISTER (EMAIL + PASSWORD) OR SIGN IN (EMAIL CODE PASSWORDLESS / PASSWORD)
  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D9AE5F]">
          Isaac Ameh Masterclass
        </p>
        <h2 className="font-display text-xl sm:text-3xl font-semibold text-white mt-1.5 tracking-tight">
          {mode === 'register' ? 'Create Your Account' : 'Sign In to Your Course'}
        </h2>
        <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
          {contextMessage ||
            (mode === 'register'
              ? 'Register with your name, email, and password to unlock free Module 0–1 lessons and synced progress.'
              : signInMethod === 'email_code'
                ? 'Enter your email to receive a one-time 6-digit login code—no password needed.'
                : 'Sign in with your email and password to continue your lessons and projects.')}
        </p>
      </div>

      {/* Primary Register / Sign In Switcher */}
      <div className="grid grid-cols-2 rounded-xl border border-white/10 bg-[#07090D]/80 p-1 gap-1">
        {(
          [
            { key: 'register', label: 'Register' },
            { key: 'login', label: 'Sign In' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => void switchMode(tab.key)}
            className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === tab.key
                ? 'bg-[#D9AE5F] text-[#07090D]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Passwordless Email Code vs. Password Toggle — SHOWN ONLY ON SIGN IN */}
      {mode === 'login' && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-1">
          <button
            type="button"
            onClick={() => void switchSignInMethod('email_code')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              signInMethod === 'email_code'
                ? 'bg-[#D9AE5F]/15 border border-[#D9AE5F]/45 text-[#E8C276] font-semibold'
                : 'border border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>Email Code</span>
          </button>
          <button
            type="button"
            onClick={() => void switchSignInMethod('password')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
              signInMethod === 'password'
                ? 'bg-[#D9AE5F]/15 border border-[#D9AE5F]/45 text-[#E8C276] font-semibold'
                : 'border border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5 shrink-0" />
            <span>Password</span>
          </button>
        </div>
      )}

      <form onSubmit={handlePrimarySubmit} className="space-y-4">
        {mode === 'register' && (
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chinedu Okafor"
              className="w-full rounded-xl border border-white/15 bg-[#07090D]/90 px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>
        )}

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/15 bg-[#07090D]/90 px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
          />
        </div>

        {(mode === 'register' || signInMethod === 'password') ? (
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              minLength={mode === 'register' ? 8 : 1}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'register' ? 'Minimum 8 characters' : 'Enter your password'}
              className="w-full rounded-xl border border-white/15 bg-[#07090D]/90 px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>
        ) : (
          <p className="text-xs text-slate-400 leading-relaxed">
            Passwordless sign-in: enter your registered email and we&apos;ll send a 6-digit login
            code straight to your inbox.
          </p>
        )}

        {/* Clerk Bot Protection mount point for Sign Up */}
        {mode === 'register' && <div id="clerk-captcha" />}

        {error && (
          <div className="rounded-xl border border-rose-400/35 bg-rose-950/40 px-4 py-3 text-xs text-rose-200 leading-relaxed">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isBusy}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] disabled:opacity-60 text-[#07090D] font-semibold text-sm py-3.5 px-5 transition-colors cursor-pointer"
        >
          {isBusy ? (
            'Please wait...'
          ) : (
            <>
              <span>
                {mode === 'register'
                  ? 'Register & Verify Email'
                  : signInMethod === 'email_code'
                    ? 'Send 6-Digit Sign-In Code'
                    : 'Sign In'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </>
          )}
        </button>
      </form>

      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D9AE5F]" />
          Secured by Clerk
        </span>
        <span>{mode === 'register' ? 'Email & Password' : 'Email Code or Password'}</span>
      </div>
    </div>
  );
};
