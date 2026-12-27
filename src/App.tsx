/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { ClerkProvider, useAuth, useClerk } from '@clerk/react';
import { ArrowUpRight, LogOut, Moon, ShieldCheck, Sun } from 'lucide-react';
import { AdminDashboardView } from './components/AdminDashboardView';
import {
  AuthModal,
  CheckoutModal,
  SignInGateView,
  type AuthMode,
} from './components/AuthAndCheckoutModals';
import { CertificateVerifyView } from './components/CertificateVerifyView';
import { HomepageView } from './components/HomepageView';
import { LessonReaderView } from './components/LessonReaderView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { api, setAuthToken, setAuthTokenProvider } from './lib/api';
import type { PublicCourseData, UserProfile, WorkshopSubmission } from './types/course';

type ViewKey = 'overview' | 'learn' | 'dashboard' | 'admin' | 'signin-gate' | 'verify';

function parseVerifyCodeFromPath(pathname: string): { isVerify: boolean; code: string } {
  const match = pathname.match(/^\/verify(?:\/([^/]+))?\/?$/i);
  if (!match) return { isVerify: false, code: '' };
  return { isVerify: true, code: decodeURIComponent(match[1] || '').trim().toUpperCase() };
}

interface PendingIntent {
  view: Exclude<ViewKey, 'overview' | 'signin-gate' | 'verify'>;
  lessonId?: string;
  label: string;
}

interface MasterclassAppProps {
  clerkEnabled: boolean;
  clerkSessionKey?: string;
  initialCourse?: PublicCourseData | null;
  onClerkSignOut?: () => Promise<void>;
}

function MasterclassApp({
  clerkEnabled,
  clerkSessionKey = 'disabled',
  initialCourse = null,
  onClerkSignOut,
}: MasterclassAppProps) {
  const [course, setCourse] = useState<PublicCourseData | null>(initialCourse);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [adminClaimed, setAdminClaimed] = useState(Boolean(initialCourse?.adminClaimed));
  const [envAdminConfigured, setEnvAdminConfigured] = useState(false);
  const [adminEmail, setAdminEmail] = useState(initialCourse?.adminEmail || 'mularn622@gmail.com');

  const initialVerify = parseVerifyCodeFromPath(
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [view, setView] = useState<ViewKey>(initialVerify.isVerify ? 'verify' : 'overview');
  const [verifyCode, setVerifyCode] = useState<string>(initialVerify.code);
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [pendingIntent, setPendingIntent] = useState<PendingIntent | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [hasRegisteredBefore, setHasRegisteredBefore] = useState<boolean>(() => {
    try {
      return localStorage.getItem('iam_registered_hint') === '1';
    } catch {
      return false;
    }
  });
  const [authModalMode, setAuthModalMode] = useState<AuthMode>(() =>
    hasRegisteredBefore ? 'login' : 'register',
  );
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('iam_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('iam_theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const isAuthorizedInstructor = Boolean(
    user && user.role === 'admin' && user.email.toLowerCase() === adminEmail.toLowerCase(),
  );

  const loadCourseAndSession = useCallback(async () => {
    const [courseData, me] = await Promise.all([api.getPublicCourse(), api.getMe()]);
    setCourse(courseData);
    setUser(me.user);
    setAdminClaimed(me.adminClaimed);
    setEnvAdminConfigured(me.envAdminConfigured);
    setAdminEmail(me.adminEmail || courseData.adminEmail || 'mularn622@gmail.com');
    setActiveLessonId((prev) => prev || courseData.modules[0]?.lessons[0]?.id || '');
  }, []);

  useEffect(() => {
    if (clerkEnabled && clerkSessionKey === 'loading') {
      return;
    }
    void loadCourseAndSession();
  }, [loadCourseAndSession, clerkEnabled, clerkSessionKey]);

  // Sync browser back/forward navigation for /verify/:code links
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseVerifyCodeFromPath(window.location.pathname);
      if (parsed.isVerify) {
        setVerifyCode(parsed.code);
        setView('verify');
      } else if (view === 'verify') {
        setView('overview');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [view]);

  const navigateToView = (nextView: ViewKey) => {
    if (nextView !== 'verify' && window.location.pathname.toLowerCase().startsWith('/verify')) {
      window.history.pushState({}, '', '/');
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVerifyPage = (code = '') => {
    const clean = code.trim().toUpperCase();
    setVerifyCode(clean);
    const targetPath = clean ? `/verify/${encodeURIComponent(clean)}` : '/verify';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setView('verify');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle return from Paystack redirect (?paystack_ref=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('paystack_ref') || params.get('reference');
    if (ref && user && !user.hasPremiumAccess) {
      api
        .verifyPaystack(ref)
        .then(async (res) => {
          setUser(res.user);
          await loadCourseAndSession();
          setBanner({
            type: 'success',
            text: 'Payment verified! Full Isaac Ameh Masterclass access is now unlocked.',
          });
          window.history.replaceState({}, document.title, window.location.pathname);
        })
        .catch((err) => {
          setBanner({
            type: 'error',
            text: err instanceof Error ? err.message : 'Unable to verify Paystack payment reference.',
          });
        });
    }
  }, [user, loadCourseAndSession]);

  // Strict Sign-In Gate helper: redirects signed-out visitors to atmospheric SignInGateView
  const navigateProtected = (intent: PendingIntent) => {
    if (!user) {
      setPendingIntent(intent);
      setView('signin-gate');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (intent.view === 'admin' && !isAuthorizedInstructor) {
      setView('dashboard');
      return;
    }
    if (intent.lessonId) {
      setActiveLessonId(intent.lessonId);
    }
    navigateToView(intent.view);
  };

  const handleAuthSuccess = async (authedUser: UserProfile) => {
    try {
      localStorage.setItem('iam_registered_hint', '1');
    } catch {
      // Ignore storage errors
    }
    setHasRegisteredBefore(true);
    setUser(authedUser);
    await loadCourseAndSession();
    const isAdminUser =
      authedUser.role === 'admin' && authedUser.email.toLowerCase() === adminEmail.toLowerCase();

    if (pendingIntent) {
      const next = pendingIntent;
      setPendingIntent(null);
      if (next.view === 'admin' && !isAdminUser) {
        setView('dashboard');
      } else {
        if (next.lessonId) setActiveLessonId(next.lessonId);
        setView(next.view);
      }
    } else if (isAdminUser) {
      setView('admin');
    } else if (view === 'signin-gate') {
      setView('learn');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    try {
      await Promise.allSettled([
        api.logout(),
        onClerkSignOut ? onClerkSignOut() : Promise.resolve(),
      ]);
    } finally {
      setAuthToken(null);
      setUser(null);
      setPendingIntent(null);
      await loadCourseAndSession();
      setView('overview');
    }
  };

  const handleToggleLessonComplete = async (lessonId: string) => {
    const res = await api.toggleLessonProgress(lessonId);
    setUser(res.user);
  };

  const handleToggleWorkshopStep = async (lessonId: string, stepKey: string) => {
    const res = await api.toggleWorkshopStep(lessonId, stepKey);
    setUser(res.user);
  };

  const handleSaveWorkshopSubmission = async (
    lessonId: string,
    payload: Omit<WorkshopSubmission, 'updatedAt'>,
  ) => {
    const res = await api.saveWorkshopSubmission(lessonId, payload);
    setUser(res.user);
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-[#07090D] flex items-center justify-center text-slate-300 font-mono text-sm">
        Loading Isaac Ameh Masterclass...
      </div>
    );
  }

  const firstLessonId = course.modules[0]?.lessons[0]?.id || '';

  const navItems: { key: 'overview' | 'learn' | 'dashboard' | 'admin'; label: string; action: () => void }[] = [
    {
      key: 'overview',
      label: 'Overview',
      action: () => navigateToView('overview'),
    },
    {
      key: 'learn',
      label: 'Learn',
      action: () =>
        navigateProtected({
          view: 'learn',
          lessonId: activeLessonId || firstLessonId,
          label: 'the Masterclass Lesson & Practical Workspace',
        }),
    },
    {
      key: 'dashboard',
      label: 'Dashboard',
      action: () =>
        navigateProtected({
          view: 'dashboard',
          label: 'your Student Dashboard',
        }),
    },
    ...(isAuthorizedInstructor
      ? [
          {
            key: 'admin' as const,
            label: 'Admin',
            action: () => navigateToView('admin'),
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#07090D] text-slate-100 flex flex-col">
      {/* STRICT 3-ZONE DARK GLASS TOP BAR (Overview, Learn, Dashboard — Admin ONLY for mularn622@gmail.com) */}
      <header className="no-print sticky top-0 z-40 h-16 border-b border-white/10 bg-[#07090D]/88 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateToView('overview')}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span className="w-7 h-7 rounded-lg bg-[#D9AE5F] text-[#07090D] font-display font-bold text-sm flex items-center justify-center shrink-0">
              IA
            </span>
            <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-white">
              Isaac Ameh <span className="text-[#E8C276]">Masterclass</span>
            </span>
          </button>

          {/* Zone 2: Clean 3-Link Primary Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            {navItems.map((nav) => {
              const active = view === nav.key;
              return (
                <button
                  key={nav.key}
                  type="button"
                  onClick={nav.action}
                  className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#E8C276] bg-[#D9AE5F]/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action + Account State */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Warm Ivory Day Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-[#D9AE5F]/50 px-2.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E8C276]" />
                  <span className="hidden sm:inline">Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#946312]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            {user ? (
              <>
                {!user.hasPremiumAccess && (
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-3.5 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    Upgrade
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <span className="hidden sm:inline font-mono text-xs text-slate-300 max-w-[130px] truncate">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-white/25 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode(hasRegisteredBefore ? 'login' : 'register');
                  setAuthModalOpen(true);
                }}
                className="rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-3 sm:px-4 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {hasRegisteredBefore ? (
                  <span>Sign In</span>
                ) : (
                  <>
                    <span className="sm:hidden">Register</span>
                    <span className="hidden sm:inline">Register for the Course</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Compact Nav (Mirrors exact authorized navItems) */}
      <div className="no-print md:hidden border-b border-white/10 bg-[#0A0D14] px-3 py-2 flex items-center justify-around text-xs">
        {navItems.map((nav) => (
          <button
            key={nav.key}
            type="button"
            onClick={nav.action}
            className={`px-3 py-1 whitespace-nowrap shrink-0 ${
              view === nav.key ? 'text-[#E8C276] font-semibold' : 'text-slate-400'
            }`}
          >
            {nav.label}
          </button>
        ))}
      </div>

      {/* Global Notification Banner */}
      {banner && (
        <div
          className={`px-4 py-3 text-center text-xs sm:text-sm font-medium ${
            banner.type === 'success'
              ? 'bg-emerald-950/60 border-b border-emerald-400/30 text-emerald-200'
              : 'bg-rose-950/60 border-b border-rose-400/30 text-rose-200'
          }`}
        >
          <span>{banner.text}</span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            className="ml-4 underline text-xs opacity-80 hover:opacity-100 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main View Switcher */}
      <div className="flex-1">
        {view === 'overview' && (
          <HomepageView
            course={course}
            user={user}
            onStartLearning={() =>
              navigateProtected({
                view: 'learn',
                lessonId: user?.lastLessonId || firstLessonId,
                label: 'Isaac Ameh Masterclass Lessons',
              })
            }
            onOpenLesson={(lessonId) =>
              navigateProtected({
                view: 'learn',
                lessonId,
                label: 'this Masterclass Lesson',
              })
            }
            onOpenCheckout={() => setCheckoutOpen(true)}
          />
        )}

        {view === 'signin-gate' && (
          <SignInGateView
            initialMode={hasRegisteredBefore ? 'login' : 'register'}
            clerkEnabled={clerkEnabled}
            adminClaimed={adminClaimed}
            envAdminConfigured={envAdminConfigured}
            adminEmail={adminEmail}
            targetLabel={pendingIntent?.label}
            onSuccess={handleAuthSuccess}
            onBackToOverview={() => {
              setPendingIntent(null);
              setView('overview');
            }}
          />
        )}

        {view === 'learn' && user && (
          <LessonReaderView
            course={course}
            user={user}
            activeLessonId={activeLessonId || firstLessonId}
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToggleComplete={handleToggleLessonComplete}
            onToggleWorkshopStep={handleToggleWorkshopStep}
            onSaveWorkshopSubmission={handleSaveWorkshopSubmission}
            onOpenCheckout={() => setCheckoutOpen(true)}
          />
        )}

        {view === 'dashboard' && user && (
          <StudentDashboardView
            course={course}
            user={user}
            onOpenLesson={(id) => {
              setActiveLessonId(id);
              navigateToView('learn');
            }}
            onOpenCheckout={() => setCheckoutOpen(true)}
            onOpenVerifyPage={(code) => openVerifyPage(code)}
          />
        )}

        {view === 'verify' && (
          <CertificateVerifyView
            initialCode={verifyCode}
            onBackToOverview={() => navigateToView('overview')}
            onCodeChange={(code) => {
              setVerifyCode(code);
              const nextPath = code ? `/verify/${encodeURIComponent(code)}` : '/verify';
              if (window.location.pathname !== nextPath) {
                window.history.replaceState({}, '', nextPath);
              }
            }}
          />
        )}

        {view === 'admin' && isAuthorizedInstructor && (
          <AdminDashboardView
            supabaseConfigured={course.supabaseConfigured}
            clerkConfigured={course.clerkConfigured}
            paystackConfigured={course.paystackConfigured}
            adminEmail={adminEmail}
            onCourseChanged={loadCourseAndSession}
          />
        )}
      </div>

      {/* Clean Editorial Footer (Zero public Admin button) */}
      <footer className="no-print border-t border-white/10 bg-[#05070B] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded bg-[#D9AE5F] text-[#07090D] font-display font-bold text-xs flex items-center justify-center">
              IA
            </span>
            <span className="font-display font-medium text-slate-200">Isaac Ameh Masterclass</span>
            <span className="text-slate-600">·</span>
            <span>Building Professional Websites with AI</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => openVerifyPage('')}
              className="text-slate-300 hover:text-[#E8C276] underline underline-offset-4 cursor-pointer transition-colors"
            >
              Verify Certificate
            </button>
            <span className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D9AE5F]" />
              Server-verified Paystack &amp; Coupons
            </span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        clerkEnabled={clerkEnabled}
        adminClaimed={adminClaimed}
        envAdminConfigured={envAdminConfigured}
        adminEmail={adminEmail}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        pricing={course.pricing}
        paystackConfigured={course.paystackConfigured}
        user={user}
        onClose={() => setCheckoutOpen(false)}
        onRequireLogin={() => {
          setAuthModalMode('register');
          setAuthModalOpen(true);
        }}
        onVerified={async (updatedUser) => {
          setUser(updatedUser);
          await loadCourseAndSession();
          setBanner({
            type: 'success',
            text: 'Enrolment confirmed! All 9 modules, 4 guided client builds, and your Portfolio Assignment are now unlocked.',
          });
        }}
      />
    </div>
  );
}

function ClerkSyncedApp({ initialCourse }: { initialCourse?: PublicCourseData | null }) {
  const { isLoaded, isSignedIn, userId, getToken } = useAuth();
  const { signOut } = useClerk();

  useEffect(() => {
    setAuthTokenProvider(() => getToken());
    return () => setAuthTokenProvider(null);
  }, [getToken]);

  const clerkSessionKey = !isLoaded
    ? 'loading'
    : isSignedIn
      ? `signed-in:${userId || 'active'}`
      : 'signed-out';

  return (
    <MasterclassApp
      clerkEnabled
      clerkSessionKey={clerkSessionKey}
      initialCourse={initialCourse}
      onClerkSignOut={async () => {
        await signOut();
      }}
    />
  );
}

function getBuildTimeClerkKey(): string {
  const raw = (import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || '').trim();
  return raw.startsWith('pk_') ? raw : '';
}

export default function App() {
  const buildTimeKey = getBuildTimeClerkKey();
  const [resolvedClerkKey, setResolvedClerkKey] = useState<string>(buildTimeKey);
  const [bootCourse, setBootCourse] = useState<PublicCourseData | null>(null);
  const [bootChecked, setBootChecked] = useState<boolean>(Boolean(buildTimeKey));

  useEffect(() => {
    if (buildTimeKey) return;
    let cancelled = false;
    api
      .getPublicCourse()
      .then((data) => {
        if (cancelled) return;
        setBootCourse(data);
        const serverKey = (data.clerkPublishableKey || '').trim();
        if (data.clerkConfigured && serverKey.startsWith('pk_')) {
          setResolvedClerkKey(serverKey);
        }
        setBootChecked(true);
      })
      .catch(() => {
        if (!cancelled) setBootChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, [buildTimeKey]);

  if (!bootChecked) {
    return (
      <div className="min-h-screen bg-[#07090D] flex items-center justify-center text-slate-300 font-mono text-sm">
        Loading Isaac Ameh Masterclass...
      </div>
    );
  }

  if (resolvedClerkKey) {
    return (
      <ClerkProvider publishableKey={resolvedClerkKey}>
        <ClerkSyncedApp initialCourse={bootCourse} />
      </ClerkProvider>
    );
  }

  return <MasterclassApp clerkEnabled={false} initialCourse={bootCourse} />;
}
