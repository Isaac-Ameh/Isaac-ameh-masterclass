import { useCallback, useEffect, useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AuthModal, CheckoutModal } from './components/AuthAndCheckoutModals';
import { HomepageView } from './components/HomepageView';
import { LessonReaderView } from './components/LessonReaderView';
import { ProjectsView } from './components/ProjectsView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { api, setAuthToken } from './lib/api';
import type { PublicCourseData, UserProfile } from './types/course';

type ActiveView = 'home' | 'learn' | 'projects' | 'dashboard' | 'admin';

export default function App() {
  const [view, setView] = useState<ActiveView>('home');
  const [course, setCourse] = useState<PublicCourseData | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [adminClaimed, setAdminClaimed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedLessonId, setSelectedLessonId] = useState<string>('les-0-1');
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(undefined);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'admin'>('login');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const fetchCourseData = useCallback(async () => {
    try {
      const [courseRes, meRes] = await Promise.all([api.getPublicCourse(), api.getMe()]);
      setCourse(courseRes);
      setUser(meRes.user);
      setAdminClaimed(meRes.adminClaimed);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load course data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourseData();
  }, [fetchCourseData]);

  // If redirected back from Paystack with ?paystack_ref=..., open verification modal
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('paystack_ref')) {
      setCheckoutOpen(true);
    }
  }, []);

  const handleOpenLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setView('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProjects = (projectId?: string) => {
    setSelectedProjectId(projectId);
    setView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode: 'login' | 'register' | 'admin' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleAuthenticated = async (authedUser: UserProfile) => {
    setUser(authedUser);
    await fetchCourseData();
    if (authedUser.role === 'admin' && view === 'admin') {
      setView('admin');
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {
      // Ignore network errors on sign out
    }
    setAuthToken(null);
    setUser(null);
    setAccountMenuOpen(false);
    await fetchCourseData();
    if (view === 'admin') setView('home');
  };

  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'home', label: 'Overview' },
    { id: 'learn', label: 'Learn' },
    { id: 'projects', label: 'Projects' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'admin', label: 'Admin' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Blueprint Academy
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === item.id
                    ? 'text-[#1D4ED8] underline underline-offset-8 decoration-2'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0 relative">
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {user.name.split(' ')[0]}
                </button>
                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg p-3 space-y-2 z-50">
                    <div className="pb-2 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                      <p className="text-[11px] text-[#047857] mt-1 font-medium">
                        {user.role === 'admin'
                          ? 'Instructor Admin'
                          : user.hasPremiumAccess
                            ? 'Premium Student'
                            : 'Free Preview Account'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleOpenAuth('login')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign In
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 text-left text-sm font-medium ${
                  view === item.id ? 'text-[#1D4ED8]' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <div className="flex-1">
        {loading ? (
          <div className="max-w-3xl mx-auto px-6 py-24 text-center text-sm text-slate-500">
            Loading Blueprint Academy...
          </div>
        ) : loadError || !course ? (
          <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-4">
            <p className="text-sm text-[#BE123C]">{loadError || 'Unable to load course platform.'}</p>
            <button
              type="button"
              onClick={fetchCourseData}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {view === 'home' && (
              <HomepageView
                course={course}
                user={user}
                onOpenLesson={handleOpenLesson}
                onOpenProjects={handleOpenProjects}
                onOpenCheckout={() => setCheckoutOpen(true)}
                onOpenAuth={() => handleOpenAuth('register')}
              />
            )}

            {view === 'learn' && (
              <LessonReaderView
                course={course}
                selectedLessonId={selectedLessonId}
                user={user}
                onSelectLesson={setSelectedLessonId}
                onUserUpdated={(updated) => setUser(updated)}
                onOpenCheckout={() => setCheckoutOpen(true)}
                onOpenAuth={() => handleOpenAuth('login')}
              />
            )}

            {view === 'projects' && (
              <ProjectsView
                projects={course.projects}
                initialProjectId={selectedProjectId}
                user={user}
                onUserUpdated={(updated) => setUser(updated)}
                onOpenAuth={() => handleOpenAuth('login')}
                onOpenCheckout={() => setCheckoutOpen(true)}
              />
            )}

            {view === 'dashboard' && (
              <StudentDashboardView
                course={course}
                user={user}
                onOpenLesson={handleOpenLesson}
                onOpenProject={handleOpenProjects}
                onOpenAuth={() => handleOpenAuth('login')}
                onOpenCheckout={() => setCheckoutOpen(true)}
              />
            )}

            {view === 'admin' && (
              <AdminDashboardView
                user={user}
                adminClaimed={adminClaimed}
                onRequireAdminAuth={() => handleOpenAuth('admin')}
                onCourseMutated={fetchCourseData}
              />
            )}
          </>
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-medium text-slate-700">
            Blueprint Academy · Building Professional Websites with AI
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setView('home')} className="hover:text-slate-900 cursor-pointer">
              Overview
            </button>
            <button type="button" onClick={() => setView('learn')} className="hover:text-slate-900 cursor-pointer">
              Curriculum
            </button>
            <button type="button" onClick={() => setView('projects')} className="hover:text-slate-900 cursor-pointer">
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleOpenAuth('admin')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Instructor Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        adminClaimed={adminClaimed}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      {course && (
        <CheckoutModal
          isOpen={checkoutOpen}
          pricing={course.pricing}
          paystackConfigured={course.paystackConfigured}
          user={user}
          onClose={() => setCheckoutOpen(false)}
          onRequireAuth={() => handleOpenAuth('register')}
          onUnlocked={async (updatedUser) => {
            setUser(updatedUser);
            await fetchCourseData();
          }}
        />
      )}
    </div>
  );
}
