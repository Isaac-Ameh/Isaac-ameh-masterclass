import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, CreditCard, Lock, ShieldCheck, X } from 'lucide-react';
import { api, setAuthToken } from '../lib/api';
import type { CoursePricing, UserProfile } from '../types/course';
import { formatNaira, isSafeExternalUrl } from './ReusableBlocks';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register' | 'admin';
  adminClaimed: boolean;
  onClose: () => void;
  onAuthenticated: (user: UserProfile) => void;
}

export function AuthModal({
  isOpen,
  initialMode = 'login',
  adminClaimed,
  onClose,
  onAuthenticated,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'admin'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passcode, setPasscode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'register') {
        const res = await api.register({ name, email, password });
        setAuthToken(res.token);
        onAuthenticated(res.user);
        onClose();
      } else if (mode === 'login') {
        const res = await api.login({ email, password });
        setAuthToken(res.token);
        onAuthenticated(res.user);
        onClose();
      } else {
        if (!adminClaimed) {
          const res = await api.claimAdmin({ name: name || 'Course Instructor', email, password });
          setAuthToken(res.token);
          onAuthenticated(res.user);
          onClose();
        } else {
          const res = await api.loginAdmin({ passcode, email: email || undefined });
          setAuthToken(res.token);
          onAuthenticated(res.user);
          onClose();
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Account authentication"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {mode === 'register'
              ? 'Create Student Account'
              : mode === 'admin'
                ? adminClaimed
                  ? 'Instructor Admin Sign In'
                  : 'Claim First-Run Admin Access'
                : 'Sign In to Blueprint Academy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pt-5">
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Student Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Free Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('admin');
                setError(null);
              }}
              className={`py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                mode === 'admin' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Instructor
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {mode === 'admin' && !adminClaimed && (
            <div className="p-3.5 rounded-lg bg-[#EFF6FF] border border-[#1D4ED8]/20 text-xs text-slate-700 leading-relaxed">
              No instructor password is set yet. Claim one-time Admin ownership below to manage lessons, YouTube resources, and student enrolments.
            </div>
          )}

          {(mode === 'register' || (mode === 'admin' && !adminClaimed)) && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chinedu Okeke"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>
          )}

          {(mode !== 'admin' || !adminClaimed) && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>
          )}

          {mode === 'admin' && adminClaimed ? (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">Instructor Password / Passcode</label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter your instructor password"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {mode === 'admin' ? 'Choose Admin Password (min 8 chars)' : 'Password'}
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>
          )}

          {error && (
            <p className="text-xs text-[#BE123C] bg-[#FFF1F2] border border-[#BE123C]/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
          >
            {busy
              ? 'Verifying...'
              : mode === 'register'
                ? 'Create Free Student Account'
                : mode === 'admin'
                  ? adminClaimed
                    ? 'Sign In to Admin Studio'
                    : 'Claim Admin Access'
                  : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

interface CheckoutModalProps {
  isOpen: boolean;
  pricing: CoursePricing;
  paystackConfigured: boolean;
  user: UserProfile | null;
  onClose: () => void;
  onRequireAuth: () => void;
  onUnlocked: (user: UserProfile) => void;
}

export function CheckoutModal({
  isOpen,
  pricing,
  paystackConfigured,
  user,
  onClose,
  onRequireAuth,
  onUnlocked,
}: CheckoutModalProps) {
  const [busy, setBusy] = useState(false);
  const [referenceInput, setReferenceInput] = useState('');
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const ref = new URLSearchParams(window.location.search).get('paystack_ref');
      if (ref) setReferenceInput(ref);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const activeAmount = pricing.introductoryOfferActive
    ? pricing.introductoryPriceNgn
    : pricing.standardPriceNgn;

  const handleInitPaystack = async () => {
    if (!user) {
      onClose();
      onRequireAuth();
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await api.initializePaystack();
      setCheckoutUrl(res.authorizationUrl);
      setReferenceInput(res.reference);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start Paystack payment.');
    } finally {
      setBusy(false);
    }
  };

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      onClose();
      onRequireAuth();
      return;
    }
    setBusy(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await api.verifyPaystack(referenceInput);
      setSuccessMsg('Payment verified on the server. Full premium course access is now unlocked.');
      onUnlocked(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Unlock Full Course"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="text-lg font-semibold text-slate-900">Unlock Full Course Access</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500">One-time full curriculum enrolment</p>
              <p className="text-2xl font-display font-bold text-slate-900 tabular-nums mt-1">
                {formatNaira(activeAmount)}
              </p>
            </div>
            <div className="text-right text-xs text-slate-600">
              <p>Standard fee: <span className="font-mono tabular-nums">{formatNaira(pricing.standardPriceNgn)}</span></p>
              <p className="text-[#047857] mt-0.5">
                First-student rate ({formatNaira(pricing.introductoryPriceNgn)}) via instructor grant
              </p>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
              <span>All 8 modules + interactive architecture diagrams and prompt templates</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
              <span>5 progressive practical projects with full briefs and testing checklists</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" />
              <span>Server-verified Paystack NGN checkout — access unlocks immediately on confirmation</span>
            </li>
          </ul>

          {!user ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequireAuth();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
            >
              Sign In or Create Account to Enrol
            </button>
          ) : (
            <div className="space-y-4">
              {!paystackConfigured && (
                <div className="p-3.5 rounded-lg bg-[#FFFBEB] border border-[#B45309]/25 text-xs text-slate-700 leading-relaxed">
                  Online Paystack checkout activates automatically once <span className="font-mono">PAYSTACK_SECRET_KEY</span> is added to server environment secrets. Your instructor can also grant your account instant access (including the {formatNaira(pricing.introductoryPriceNgn)} founding rate) from the Admin Studio.
                </div>
              )}

              <button
                type="button"
                disabled={busy}
                onClick={handleInitPaystack}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>{busy ? 'Contacting Paystack...' : `Pay ${formatNaira(activeAmount)} with Paystack`}</span>
              </button>

              {checkoutUrl && isSafeExternalUrl(checkoutUrl) && (
                <div className="p-4 rounded-lg bg-[#EFF6FF] border border-[#1D4ED8]/25 space-y-2 text-xs">
                  <p className="font-semibold text-slate-900">Paystack Checkout Ready</p>
                  <p className="text-slate-600">
                    Complete your payment on Paystack, then click Verify Reference below to unlock access immediately.
                  </p>
                  <a
                    href={checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Open Paystack Payment Page →
                  </a>
                </div>
              )}

              <form onSubmit={handleVerify} className="pt-3 border-t border-slate-200 space-y-2.5">
                <label className="block text-xs font-medium text-slate-700">
                  Already completed Paystack payment? Verify transaction reference:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={referenceInput}
                    onChange={(e) => setReferenceInput(e.target.value)}
                    placeholder="e.g. BPA-..."
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <button
                    type="submit"
                    disabled={busy || !referenceInput.trim()}
                    className="px-4 py-2 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    Verify Payment
                  </button>
                </div>
              </form>
            </div>
          )}

          {error && (
            <p className="text-xs text-[#BE123C] bg-[#FFF1F2] border border-[#BE123C]/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          {successMsg && (
            <p className="text-xs text-[#047857] bg-[#ECFDF5] border border-[#047857]/20 rounded-lg px-3 py-2">
              {successMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
