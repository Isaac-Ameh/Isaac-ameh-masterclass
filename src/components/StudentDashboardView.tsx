import React from 'react';
import { ArrowRight, Award, BookOpen, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import type { PublicCourseData, UserProfile } from '../types/course';

interface StudentDashboardViewProps {
  course: PublicCourseData;
  user: UserProfile;
  onOpenLesson: (lessonId: string) => void;
  onOpenProjects: () => void;
  onOpenCheckout: () => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  course,
  user,
  onOpenLesson,
  onOpenProjects,
  onOpenCheckout,
}) => {
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const completedCount = user.completedLessonIds.length;
  const totalLessons = allLessons.length;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const resumeLesson =
    allLessons.find((l) => l.id === user.lastLessonId) ||
    allLessons.find((l) => !user.completedLessonIds.includes(l.id) && (l.isFree || user.hasPremiumAccess)) ||
    allLessons[0];

  const totalProjectChecks = course.projects.reduce((acc, p) => acc + p.testingChecklist.length, 0);
  const completedProjectChecks = Object.values(user.projectChecklistProgress).reduce(
    (acc, list) => acc + list.length,
    0,
  );

  return (
    <div className="bg-[#07090D] min-h-[calc(100vh-4rem)] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Top Banner */}
        <header className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
              Student Workspace · {user.hasPremiumAccess ? 'Full Masterclass Member' : 'Free Foundation Account'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Welcome back, {user.name}
            </h1>
            <p className="text-sm text-slate-400">
              {user.email}
              {user.accessNote ? ` · ${user.accessNote}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {resumeLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-5 py-3 cursor-pointer"
              >
                Resume Learning
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {!user.hasPremiumAccess && (
              <button
                type="button"
                onClick={onOpenCheckout}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D9AE5F]/50 bg-[#D9AE5F]/10 hover:bg-[#D9AE5F]/20 text-[#E8C276] font-semibold text-sm px-5 py-3 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Upgrade / Apply Coupon
              </button>
            )}
          </div>
        </header>

        {/* Progress Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400">
              <span>Curriculum Mastery</span>
              <BookOpen className="w-4 h-4 text-[#D9AE5F]" />
            </div>
            <p className="font-display text-4xl font-semibold tabular-nums text-white">{percent}%</p>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-[#D9AE5F] transition-all duration-300" style={{ width: `${percent}%` }} />
            </div>
            <p className="font-mono text-xs tabular-nums text-slate-400">
              {completedCount} of {totalLessons} lessons completed
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400">
              <span>Client Project QA</span>
              <Award className="w-4 h-4 text-[#D9AE5F]" />
            </div>
            <p className="font-display text-4xl font-semibold tabular-nums text-white">
              {completedProjectChecks}
              <span className="text-lg text-slate-500">/{totalProjectChecks}</span>
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Verified testing items across the 5 guided practical builds.
            </p>
            <button
              type="button"
              onClick={onOpenProjects}
              className="text-xs font-medium text-[#E8C276] hover:underline cursor-pointer"
            >
              Open Practical Build Lab →
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400">
              <span>Enrolment Tier</span>
              {user.hasPremiumAccess ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <Lock className="w-4 h-4 text-slate-400" />
              )}
            </div>
            <p className="font-display text-2xl font-semibold text-white">
              {user.hasPremiumAccess ? 'Full Lifetime Access' : 'Free Foundation Tier'}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {user.hasPremiumAccess
                ? 'All 8 modules, interactive labs, troubleshooting archives, and 5 client builds are unlocked.'
                : 'Module 0 & Module 1 are open. Enrol anytime—apply an instructor coupon at checkout for ₦10,000.'}
            </p>
          </div>
        </div>

        {/* Module-by-Module Progress */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-white">Your Module Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {course.modules.map((mod) => {
              const modDone = mod.lessons.filter((l) => user.completedLessonIds.includes(l.id)).length;
              const modTotal = mod.lessons.length;
              const modPct = modTotal > 0 ? Math.round((modDone / modTotal) * 100) : 0;
              const firstLesson = mod.lessons[0];

              return (
                <div
                  key={mod.id}
                  className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <span className="text-[#E8C276]">{mod.code}</span>
                      <span className="tabular-nums text-slate-400">
                        {modDone}/{modTotal} ({modPct}%)
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mt-1">{mod.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{mod.subtitle}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-[#D9AE5F]" style={{ width: `${modPct}%` }} />
                    </div>
                    {firstLesson && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(firstLesson.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8C276] hover:text-white cursor-pointer"
                      >
                        {modDone > 0 ? 'Continue Module' : 'Start Module'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
