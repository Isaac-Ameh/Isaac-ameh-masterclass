import { ArrowRight, BookOpen, CheckCircle2, FolderKanban, Lock, ShieldCheck } from 'lucide-react';
import type { PublicCourseData, UserProfile } from '../types/course';
import { formatNaira } from './ReusableBlocks';

interface StudentDashboardViewProps {
  course: PublicCourseData;
  user: UserProfile | null;
  onOpenLesson: (lessonId: string) => void;
  onOpenProject: (projectId: string) => void;
  onOpenAuth: () => void;
  onOpenCheckout: () => void;
}

export function StudentDashboardView({
  course,
  user,
  onOpenLesson,
  onOpenProject,
  onOpenAuth,
  onOpenCheckout,
}: StudentDashboardViewProps) {
  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center space-y-5">
        <h1 className="text-3xl font-display font-bold text-slate-900">Student Dashboard</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Sign in or create a free student account to track completed lessons, save your practical project checklists, and access unlocked premium modules.
        </p>
        <button
          type="button"
          onClick={onOpenAuth}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
        >
          Sign In or Create Free Account
        </button>
      </div>
    );
  }

  const allLessons = course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleCode: m.code, moduleTitle: m.title })),
  );
  const completedLessons = allLessons.filter((l) => user.completedLessonIds.includes(l.id));
  const progressPct = allLessons.length > 0 ? Math.round((completedLessons.length / allLessons.length) * 100) : 0;

  const continueLesson =
    allLessons.find((l) => l.id === user.lastLessonId) ||
    allLessons.find((l) => !user.completedLessonIds.includes(l.id) && (!l.locked || user.hasPremiumAccess)) ||
    allLessons[0];

  const activeAmount = course.pricing.introductoryOfferActive
    ? course.pricing.introductoryPriceNgn
    : course.pricing.standardPriceNgn;

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-14 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">Student Workspace</p>
          <h1 className="text-3xl font-display font-bold text-slate-900 mt-1">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{user.email}</p>
        </div>

        {continueLesson && (
          <button
            type="button"
            onClick={() => onOpenLesson(continueLesson.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer whitespace-nowrap"
          >
            <span>Continue Learning</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </header>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Enrolment Status</p>
          <div className="flex items-center gap-2 mt-2">
            {user.hasPremiumAccess ? (
              <>
                <ShieldCheck className="w-5 h-5 text-[#047857]" />
                <span className="text-lg font-display font-bold text-slate-900">Premium Active</span>
              </>
            ) : (
              <>
                <Lock className="w-5 h-5 text-[#B45309]" />
                <span className="text-lg font-display font-bold text-slate-900">Free Preview Tier</span>
              </>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            {user.hasPremiumAccess
              ? user.accessNote || 'Full curriculum & project prompts unlocked'
              : 'Upgrade anytime to unlock all 8 modules'}
          </p>
        </div>

        <div className="p-6 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Course Progress</p>
          <p className="text-2xl font-display font-bold text-slate-900 tabular-nums mt-2">{progressPct}%</p>
          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden mt-3">
            <div className="h-full bg-[#1D4ED8]" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Completed Lessons</p>
          <p className="text-2xl font-display font-bold text-slate-900 tabular-nums mt-2">
            {completedLessons.length} / {allLessons.length}
          </p>
          <p className="text-xs text-slate-500 mt-1.5">Across {course.modules.length} curriculum modules</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Next Recommended Step</p>
          <p className="text-sm font-semibold text-slate-900 mt-2 line-clamp-2">
            {continueLesson ? continueLesson.title : 'All lessons completed'}
          </p>
          {continueLesson && (
            <button
              type="button"
              onClick={() => onOpenLesson(continueLesson.id)}
              className="text-xs font-semibold text-[#1D4ED8] hover:underline mt-2 cursor-pointer"
            >
              Resume Lesson →
            </button>
          )}
        </div>
      </div>

      {/* Upgrade Banner for Free Students */}
      {!user.hasPremiumAccess && (
        <div className="p-6 rounded-xl border border-[#1D4ED8]/25 bg-[#EFF6FF]/70 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8]">Upgrade to Full Access</p>
            <h2 className="text-lg font-display font-bold text-slate-900 mt-0.5">
              Unlock Modules 1–8, Backend &amp; Database Integration, and All 5 Client Projects
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Pay once via Paystack ({formatNaira(activeAmount)}) with instant server verification, or contact the instructor if you are claiming the {formatNaira(course.pricing.introductoryPriceNgn)} first-student founding rate.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCheckout}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer whitespace-nowrap"
          >
            Unlock Full Course
          </button>
        </div>
      )}

      {/* Two-column Progress Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Completed Lessons */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#1D4ED8]" />
              <h2 className="text-base font-semibold text-slate-900">Completed Lessons</h2>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">{completedLessons.length}</span>
          </div>
          {completedLessons.length === 0 ? (
            <div className="p-6 text-sm text-slate-500">
              You have not marked any lessons complete yet. Open your first free lesson and tick “Mark Lesson Complete” at the bottom once finished.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {completedLessons.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onOpenLesson(lesson.id)}
                  className="w-full px-6 py-3.5 text-left hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{lesson.title}</p>
                      <p className="text-xs text-slate-500">{lesson.moduleCode}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#1D4ED8] shrink-0">Review</span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Practical Project Checklist Progress */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
            <FolderKanban className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="text-base font-semibold text-slate-900">Practical Project Progress</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {course.projects.map((proj) => {
              const done = user.projectChecklistProgress[proj.id]?.length || 0;
              const total = proj.testingChecklist.length;
              const projPct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onOpenProject(proj.id)}
                  className="w-full px-6 py-4 text-left hover:bg-slate-50 space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-900">{proj.title}</p>
                    <span className="text-xs font-mono text-slate-600 tabular-nums">
                      {done}/{total} QA checks
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-[#047857]" style={{ width: `${projPct}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
