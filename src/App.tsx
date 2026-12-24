/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { LogOut, ShieldCheck, Sparkles } from 'lucide-react';
import { AdminDashboardView } from './components/AdminDashboardView';
import {
  AuthModal,
  CheckoutModal,
  SignInGateView,
  type AuthMode,
} from './components/AuthAndCheckoutModals';
import { HomepageView } from './components/HomepageView';
import { LessonReaderView } from './components/LessonReaderView';
import { ProjectsView } from './components/ProjectsView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { api, setAuthToken } from './lib/api';
import type { PublicCourseData, UserProfile } from './types/course';

type ViewKey = 'overview' | 'learn' | 'projects' | 'dashboard' | 'admin' | 'signin-gate';

interface PendingIntent {
  view: Exclude<ViewKey, 'overview' | 'signin-gate'>;
  lessonId?: string;
  label: string;
}

export default function App() {
  const [course, setCourse] = useState<PublicCourseData | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [adminClaimed, setAdminClaimed] = useState(false);
  const [envAdminConfigured, setEnvAdminConfigured] = useState(false);
  const [adminEmail, setAdminEmail] = useState('mularn622@gmail.com');

  const [view, setView] = useState<ViewKey>('overview');
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [pendingIntent, setPendingIntent] = useState<PendingIntent | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthMode>('login');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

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
    void loadCourseAndSession();
  }, [loadCourseAndSession]);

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
    if (intent.view === 'admin' && user.role !== 'admin') {
      setAuthModalMode('admin');
      setAuthModalOpen(true);
      return;
    }
    if (intent.lessonId) {
      setActiveLessonId(intent.lessonId);
    }
    setView(intent.view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = async (authedUser: UserProfile) => {
    setUser(authedUser);
    await loadCourseAndSession();
    if (pendingIntent) {
      const next = pendingIntent;
      setPendingIntent(null);
      if (next.view === 'admin' && authedUser.role !== 'admin') {
        setView('dashboard');
      } else {
        if (next.lessonId) setActiveLessonId(next.lessonId);
        setView(next.view);
      }
    } else if (authedUser.role === 'admin') {
      setView('admin');
    } else if (view === 'signin-gate') {
      setView('learn');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    try {
      await api.logout();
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

  const handleToggleProjectChecklist = async (projectId: string, checkIndex: number) => {
    const res = await api.toggleProjectChecklist(projectId, checkIndex);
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

  return (
    <div className="min-h-screen bg-[#07090D] text-slate-100 flex flex-col">
      {/* STRICT 3-ZONE DARK GLASS TOP BAR */}
      <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#07090D]/88 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span className="w-7 h-7 rounded-lg bg-[#D9AE5F] text-[#07090D] font-display font-bold text-sm flex items-center justify-center shrink-0">
              IA
            </span>
            <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-white">
              Isaac Ameh <span className="text-[#E8C276]">Masterclass</span>
            </span>
          </button>

          {/* Zone 2: Primary Navigation (5 concise single-line links) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {(
              [
                {
                  key: 'overview',
                  label: 'Overview',
                  action: () => setView('overview'),
                },
                {
                  key: 'learn',
                  label: 'Learn',
                  action: () =>
                    navigateProtected({
                      view: 'learn',
                      lessonId: activeLessonId || firstLessonId,
                      label: 'the Masterclass Lesson Workspace',
                    }),
                },
                {
                  key: 'projects',
                  label: 'Projects',
                  action: () =>
                    navigateProtected({
                      view: 'projects',
                      label: 'the Practical Projects Lab',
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
                {
                  key: 'admin',
                  label: 'Admin',
                  action: () => {
                    if (user?.role === 'admin') {
                      setView('admin');
                    } else {
                      setAuthModalMode('admin');
                      setAuthModalOpen(true);
                    }
                  },
                },
              ] as const
            ).map((nav) => {
              const active = view === nav.key;
              return (
                <button
                  key={nav.key}
                  type="button"
                  onClick={nav.action}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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

          {/* Zone 3: Single Primary Action + Account State */}
          <div className="flex items-center gap-2.5 shrink-0">
            {user ? (
              <>
                {!user.hasPremiumAccess && (
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-3.5 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Upgrade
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
                  setAuthModalMode('login');
                  setAuthModalOpen(true);
                }}
                className="rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-4 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Compact Nav */}
      <div className="md:hidden border-b border-white/10 bg-[#0A0D14] px-3 py-2 flex items-center justify-around text-xs">
        <button
          type="button"
          onClick={() => setView('overview')}
          className={`px-2 py-1 ${view === 'overview' ? 'text-[#E8C276] font-semibold' : 'text-slate-400'}`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() =>
            navigateProtected({
              view: 'learn',
              lessonId: activeLessonId || firstLessonId,
              label: 'the Masterclass Lesson Workspace',
            })
          }
          className={`px-2 py-1 ${view === 'learn' ? 'text-[#E8C276] font-semibold' : 'text-slate-400'}`}
        >
          Learn
        </button>
        <button
          type="button"
          onClick={() => navigateProtected({ view: 'projects', label: 'the Practical Projects Lab' })}
          className={`px-2 py-1 ${view === 'projects' ? 'text-[#E8C276] font-semibold' : 'text-slate-400'}`}
        >
          Projects
        </button>
        <button
          type="button"
          onClick={() => navigateProtected({ view: 'dashboard', label: 'your Student Dashboard' })}
          className={`px-2 py-1 ${view === 'dashboard' ? 'text-[#E8C276] font-semibold' : 'text-slate-400'}`}
        >
          Dashboard
        </button>
        <button
          type="button"
          onClick={() => {
            if (user?.role === 'admin') {
              setView('admin');
            } else {
              setAuthModalMode('admin');
              setAuthModalOpen(true);
            }
          }}
          className={`px-2 py-1 ${view === 'admin' ? 'text-[#E8C276] font-semibold' : 'text-slate-400'}`}
        >
          Admin
        </button>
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
            onOpenProjects={() =>
              navigateProtected({
                view: 'projects',
                label: 'the 5 Client Projects Lab',
              })
            }
          />
        )}

        {view === 'signin-gate' && (
          <SignInGateView
            initialMode={pendingIntent?.view === 'admin' ? 'admin' : 'register'}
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
            onOpenCheckout={() => setCheckoutOpen(true)}
          />
        )}

        {view === 'projects' && user && (
          <ProjectsView
            projects={course.projects}
            user={user}
            onToggleChecklist={handleToggleProjectChecklist}
            onOpenCheckout={() => setCheckoutOpen(true)}
          />
        )}

        {view === 'dashboard' && user && (
          <StudentDashboardView
            course={course}
            user={user}
            onOpenLesson={(id) => {
              setActiveLessonId(id);
              setView('learn');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenProjects={() => setView('projects')}
            onOpenCheckout={() => setCheckoutOpen(true)}
          />
        )}

        {view === 'admin' && user?.role === 'admin' && (
          <AdminDashboardView
            supabaseConfigured={course.supabaseConfigured}
            clerkConfigured={course.clerkConfigured}
            paystackConfigured={course.paystackConfigured}
            adminEmail={adminEmail}
            onCourseChanged={loadCourseAndSession}
          />
        )}
      </div>

      {/* Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#05070B] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded bg-[#D9AE5F] text-[#07090D] font-display font-bold text-xs flex items-center justify-center">
              IA
            </span>
            <span className="font-display font-medium text-slate-200">Isaac Ameh Masterclass</span>
            <span className="text-slate-600">·</span>
            <span>Building Professional Websites with AI</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D9AE5F]" />
              Server-verified Paystack &amp; Coupons
            </span>
            <button
              type="button"
              onClick={() => {
                setAuthModalMode('admin');
                setAuthModalOpen(true);
              }}
              className="text-slate-400 hover:text-[#E8C276] cursor-pointer"
            >
              Instructor Studio
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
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
            text: 'Enrolment confirmed! All 8 modules and 5 practical client builds are now unlocked.',
          });
        }}
      />
    </div>
  );
}
