import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import { api, setAuthToken } from '../lib/api';
import type { CouponValidationResult, CoursePricing, UserProfile } from '../types/course';
import { ClerkAuthFormContent } from './ClerkAuthForms';
import { ImageWithFallback } from './ReusableBlocks';

export type AuthMode = 'register' | 'login';

interface AuthFormProps {
  initialMode?: AuthMode;
  adminClaimed: boolean;
  envAdminConfigured: boolean;
  adminEmail: string;
  onSuccess: (user: UserProfile) => void;
  contextMessage?: string;
}

const AuthFormContent: React.FC<AuthFormProps> = ({
  initialMode = 'register',
  adminClaimed,
  envAdminConfigured,
  adminEmail,
  onSuccess,
  contextMessage,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
    setPassword('');
  }, [initialMode]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setPassword('');
  };

  const isFirstTimeInstructorSetup =
    email.trim().toLowerCase() === adminEmail.toLowerCase() &&
    !adminClaimed &&
    !envAdminConfigured;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      let res: { user: UserProfile; token: string };
      if (isFirstTimeInstructorSetup) {
        res = await api.claimAdmin({
          name: name.trim().length >= 2 ? name.trim() : 'Isaac Ameh',
          email: adminEmail,
          password,
        });
      } else if (mode === 'register') {
        res = await api.register({ name, email, password });
      } else {
        res = await api.login({ email, password });
      }

      setAuthToken(res.token);
      onSuccess(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D9AE5F]">
          Isaac Ameh Masterclass
        </p>
        <h2 className="font-display text-xl sm:text-3xl font-semibold text-white mt-1.5 tracking-tight">
          {mode === 'register'
            ? 'Register for the Course'
            : isFirstTimeInstructorSetup
              ? 'Set your private instructor password'
              : 'Sign in to your course'}
        </h2>
        <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
          {contextMessage ||
            (mode === 'register'
              ? 'Register free to unlock Module 0–1 foundation lessons, interactive labs, and progress tracking. Your browser remembers you automatically.'
              : 'Welcome back. Sign in with your email and password to continue your lessons and projects.')}
        </p>
      </div>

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
            onClick={() => switchMode(tab.key)}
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

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
            {isFirstTimeInstructorSetup
              ? 'Create Private Instructor Password (min. 8 chars)'
              : 'Password'}
          </label>
          <input
            type="password"
            required
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            minLength={mode === 'register' || isFirstTimeInstructorSetup ? 8 : 1}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={
              mode === 'register' || isFirstTimeInstructorSetup
                ? 'Minimum 8 characters'
                : 'Enter your password'
            }
            className="w-full rounded-xl border border-white/15 bg-[#07090D]/90 px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
          />
        </div>

        {isFirstTimeInstructorSetup && (
          <div className="rounded-xl border border-[#D9AE5F]/30 bg-[#D9AE5F]/10 p-3.5 text-xs text-[#F3D89B] leading-relaxed">
            First-time owner setup recognised. Choose a private password (at least 8 characters) to activate your instructor workspace automatically upon sign-in.
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-400/35 bg-rose-950/40 px-4 py-3 text-xs text-rose-200 leading-relaxed">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] disabled:opacity-60 text-[#07090D] font-semibold text-sm py-3.5 px-5 transition-colors cursor-pointer"
        >
          {loading ? (
            'Please wait...'
          ) : (
            <>
              <span>
                {mode === 'register'
                  ? 'Register for the Course'
                  : isFirstTimeInstructorSetup
                    ? 'Set Password & Sign In'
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
          Auto-remember session
        </span>
        <span>Secure &amp; encrypted</span>
      </div>
    </div>
  );
};

interface SignInGateViewProps {
  initialMode?: AuthMode;
  clerkEnabled: boolean;
  adminClaimed: boolean;
  envAdminConfigured: boolean;
  adminEmail: string;
  targetLabel?: string;
  onSuccess: (user: UserProfile) => void;
  onBackToOverview: () => void;
}

export const SignInGateView: React.FC<SignInGateViewProps> = ({
  initialMode = 'register',
  clerkEnabled,
  adminClaimed,
  envAdminConfigured,
  adminEmail,
  targetLabel,
  onSuccess,
  onBackToOverview,
}) => {
  const gateMessage = targetLabel
    ? `Register or sign in to open ${targetLabel}.`
    : 'Register or sign in to enter Isaac Ameh Masterclass lessons and workspaces.';

  return (
    <section className="relative min-h-[calc(100dvh-4rem)] flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12 overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/src/assets/images/backdrop_auth_atelier_1798074831095.jpg"
          alt="Isaac Ameh Masterclass private studio workspace"
          className="w-full h-full object-cover animate-cinema-drift opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D]/90 via-[#07090D]/75 to-[#07090D]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(217,174,95,0.12) 0%, rgba(7,9,13,0.92) 68%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md animate-fade-rise">
        <button
          type="button"
          onClick={onBackToOverview}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-[#E8C276] mb-4 sm:mb-5 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Masterclass Overview
        </button>

        <div className="rounded-2xl border border-white/15 bg-[#0D1119]/88 backdrop-blur-xl p-5 sm:p-8 shadow-2xl shadow-black/60">
          {clerkEnabled ? (
            <ClerkAuthFormContent
              initialMode={initialMode}
              onSuccess={onSuccess}
              contextMessage={gateMessage}
            />
          ) : (
            <AuthFormContent
              initialMode={initialMode}
              adminClaimed={adminClaimed}
              envAdminConfigured={envAdminConfigured}
              adminEmail={adminEmail}
              onSuccess={onSuccess}
              contextMessage={gateMessage}
            />
          )}
        </div>
      </div>
    </section>
  );
};

interface AuthModalProps {
  isOpen: boolean;
  initialMode: AuthMode;
  clerkEnabled: boolean;
  adminClaimed: boolean;
  envAdminConfigured: boolean;
  adminEmail: string;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  clerkEnabled,
  adminClaimed,
  envAdminConfigured,
  adminEmail,
  onClose,
  onSuccess,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 backdrop-blur-md p-3 sm:p-4">
      <div className="relative w-full max-w-md max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1119] p-5 sm:p-8 shadow-2xl animate-fade-rise my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close course registration dialog"
          className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 w-9 h-9 rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {clerkEnabled ? (
          <ClerkAuthFormContent
            initialMode={initialMode}
            onSuccess={(u) => {
              onSuccess(u);
              onClose();
            }}
          />
        ) : (
          <AuthFormContent
            initialMode={initialMode}
            adminClaimed={adminClaimed}
            envAdminConfigured={envAdminConfigured}
            adminEmail={adminEmail}
            onSuccess={(u) => {
              onSuccess(u);
              onClose();
            }}
          />
        )}
      </div>
    </div>
  );
};

interface CheckoutModalProps {
  isOpen: boolean;
  pricing: CoursePricing;
  paystackConfigured: boolean;
  user: UserProfile | null;
  onClose: () => void;
  onRequireLogin: () => void;
  onVerified: (user: UserProfile) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  pricing,
  paystackConfigured,
  user,
  onClose,
  onRequireLogin,
  onVerified,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<CouponValidationResult | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const [loadingPay, setLoadingPay] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [manualRef, setManualRef] = useState('');
  const [verifyingRef, setVerifyingRef] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPayError(null);
      setCouponError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const baseFee = pricing.introductoryOfferActive ? pricing.introductoryPriceNgn : pricing.standardPriceNgn;
  const finalFee = appliedCoupon ? appliedCoupon.finalPriceNgn : baseFee;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponError(null);
    setValidatingCoupon(true);
    try {
      const res = await api.validateCoupon(couponInput.trim());
      setAppliedCoupon(res.coupon);
    } catch (err) {
      setAppliedCoupon(null);
      setCouponError(err instanceof Error ? err.message : 'Invalid coupon code.');
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleStartPaystack = async () => {
    if (!user) {
      onClose();
      onRequireLogin();
      return;
    }
    setPayError(null);
    setLoadingPay(true);
    try {
      const res = await api.initializePaystack(appliedCoupon?.code);
      if (res.instantUnlock && res.user) {
        onVerified(res.user);
        onClose();
        return;
      }
      if (res.authorizationUrl) {
        window.location.href = res.authorizationUrl;
      }
    } catch (err) {
      setPayError(err instanceof Error ? err.message : 'Could not start Paystack checkout.');
    } finally {
      setLoadingPay(false);
    }
  };

  const handleVerifyRef = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualRef.trim()) return;
    setPayError(null);
    setVerifyingRef(true);
    try {
      const res = await api.verifyPaystack(manualRef.trim(), appliedCoupon?.code);
      onVerified(res.user);
      onClose();
    } catch (err) {
      setPayError(err instanceof Error ? err.message : 'Could not verify Paystack reference.');
    } finally {
      setVerifyingRef(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0D1119] p-6 sm:p-8 shadow-2xl animate-fade-rise max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout dialog"
          className="absolute right-4 top-4 w-9 h-9 rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AE5F]">
          Isaac Ameh Masterclass · Full Enrolment
        </p>
        <h3 className="font-display text-2xl font-semibold text-white mt-1.5">
          Unlock all 9 modules, 4 deep builds &amp; Capstone Portfolio Assignment
        </h3>
        <p className="text-sm text-slate-400 mt-1">
          One-time lifetime payment in Nigerian Naira verified securely on the server via Paystack.
        </p>

        {/* Price Summary Card */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Course Fee</span>
            <div className="text-right flex items-baseline justify-end gap-2.5">
              {pricing.standardPriceNgn > finalFee && (
                <span className="font-mono text-sm sm:text-base tabular-nums text-slate-500 line-through decoration-2">
                  ₦{pricing.standardPriceNgn.toLocaleString('en-NG')}
                </span>
              )}
              <span className="font-display text-3xl font-semibold tabular-nums text-white">
                ₦{finalFee.toLocaleString('en-NG')}
              </span>
            </div>
          </div>

          {appliedCoupon && (
            <div className="flex items-center justify-between rounded-lg border border-emerald-400/30 bg-emerald-950/30 px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Coupon <strong className="font-mono">{appliedCoupon.code}</strong> applied · You save{' '}
                  <strong className="font-mono tabular-nums">₦{appliedCoupon.savingsNgn.toLocaleString('en-NG')}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAppliedCoupon(null);
                  setCouponInput('');
                }}
                className="text-slate-400 hover:text-white underline cursor-pointer ml-2"
              >
                Remove
              </button>
            </div>
          )}

          {/* Coupon Input */}
          <form onSubmit={handleApplyCoupon} className="pt-2 border-t border-white/10 flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Promo or coupon code (optional)"
                className="w-full rounded-lg border border-white/15 bg-[#0D1119] pl-9 pr-3 py-2.5 font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
              />
            </div>
            <button
              type="submit"
              disabled={validatingCoupon || !couponInput.trim()}
              className="px-4 py-2.5 rounded-lg border border-[#D9AE5F]/50 bg-[#D9AE5F]/10 text-[#E8C276] hover:bg-[#D9AE5F]/20 disabled:opacity-50 text-xs font-semibold cursor-pointer shrink-0"
            >
              {validatingCoupon ? 'Checking...' : 'Apply'}
            </button>
          </form>

          {couponError && <p className="text-xs text-rose-300">{couponError}</p>}
        </div>

        {/* Included checklist */}
        <ul className="mt-5 space-y-2 text-xs text-slate-300">
          {[
            'All 9 structured modules + interactive architecture labs & full-experience ideation blueprints',
            '4 deep 6-stage interactive client build workshops (Salon, Restaurant, School Portal, Management App)',
            'Module 9 Student Capstone Assignment: Personal Portfolio Website + 8-Point Grading Rubric',
            '100% tool-matched verified videos + Supabase, Clerk, Paystack, Resend & GitHub playbooks',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D9AE5F] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {payError && (
          <div className="mt-4 rounded-xl border border-rose-400/35 bg-rose-950/40 p-3.5 text-xs text-rose-200 leading-relaxed">
            {payError}
          </div>
        )}

        <div className="mt-6 space-y-3">
          {!user ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequireLogin();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3.5 px-5 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Register for the Course to Enrol
            </button>
          ) : (
            <button
              type="button"
              disabled={loadingPay}
              onClick={handleStartPaystack}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] disabled:opacity-60 text-[#07090D] font-semibold text-sm py-3.5 px-5 cursor-pointer"
            >
              {loadingPay
                ? 'Preparing secure checkout...'
                : finalFee === 0
                  ? 'Unlock Free With Valid Coupon'
                  : `Pay ₦${finalFee.toLocaleString('en-NG')} Securely with Paystack`}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {!paystackConfigured && (
            <p className="text-[11px] text-slate-400 text-center leading-relaxed">
              Paystack live checkout is being configured. Contact Isaac Ameh directly to confirm your enrolment and activate full access.
            </p>
          )}
        </div>

        {/* Manual Paystack Reference Verifier */}
        {user && paystackConfigured && (
          <form onSubmit={handleVerifyRef} className="mt-5 pt-4 border-t border-white/10 space-y-2">
            <label className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <KeyRound className="w-3.5 h-3.5 text-[#D9AE5F]" />
              Already paid? Verify Paystack reference
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={manualRef}
                onChange={(e) => setManualRef(e.target.value)}
                placeholder="IAM-..."
                className="flex-1 rounded-lg border border-white/15 bg-[#07090D] px-3 py-2 font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
              />
              <button
                type="submit"
                disabled={verifyingRef || !manualRef.trim()}
                className="px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.05] text-xs font-medium text-white hover:border-[#D9AE5F] disabled:opacity-50 cursor-pointer"
              >
                {verifyingRef ? 'Verifying...' : 'Verify'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
