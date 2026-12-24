import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Globe,
  Lock,
} from 'lucide-react';
import { api } from '../lib/api';
import type {
  CertificateEligibility,
  CertificateRecord,
  PublicCourseData,
  UserProfile,
} from '../types/course';
import { CertificateShowcase } from './CertificateShowcase';

interface StudentDashboardViewProps {
  course: PublicCourseData;
  user: UserProfile;
  onOpenLesson: (lessonId: string) => void;
  onOpenCheckout: () => void;
  onOpenVerifyPage: (code: string) => void;
}

const WORKSHOP_META: {
  lessonId: string;
  tag: string;
  title: string;
  defaultBrand: string;
  expectedSteps: number;
  isAssignment?: boolean;
}[] = [
  {
    lessonId: 'les-8-1',
    tag: 'Build 01 · Beginner',
    title: 'Barbing Salon Booking Website',
    defaultBrand: 'Crown & Blade Grooming Studio',
    expectedSteps: 24,
  },
  {
    lessonId: 'les-8-2',
    tag: 'Build 02 · Intermediate',
    title: 'Modern Restaurant & Reservations',
    defaultBrand: 'Zaria Table Bistro',
    expectedSteps: 24,
  },
  {
    lessonId: 'les-8-3',
    tag: 'Build 03 · Intermediate',
    title: 'Private School Admissions & CMS',
    defaultBrand: 'Crescent Ridge Academy',
    expectedSteps: 24,
  },
  {
    lessonId: 'les-8-4',
    tag: 'Build 04 · Advanced',
    title: 'Full-Stack Client Management App',
    defaultBrand: 'Kova Studio Ops',
    expectedSteps: 24,
  },
  {
    lessonId: 'les-9-1',
    tag: 'Module 9 · Capstone Assignment',
    title: 'Personal Portfolio Website',
    defaultBrand: 'Your Personal Studio',
    expectedSteps: 32,
    isAssignment: true,
  },
];

function isSafeHttpUrl(raw?: string): boolean {
  if (!raw) return false;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  course,
  user,
  onOpenLesson,
  onOpenCheckout,
  onOpenVerifyPage,
}) => {
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const completedCount = user.completedLessonIds.length;
  const totalLessons = allLessons.length;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const resumeLesson =
    allLessons.find((l) => l.id === user.lastLessonId) ||
    allLessons.find((l) => !user.completedLessonIds.includes(l.id) && (l.isFree || user.hasPremiumAccess)) ||
    allLessons[0];

  const workshopProgress = user.workshopProgress || {};
  const workshopSubmissions = user.workshopSubmissions || {};
  const portfolioSubmissionUrl = workshopSubmissions['les-9-1']?.liveUrl || '';
  const hasPortfolioUrl = isSafeHttpUrl(portfolioSubmissionUrl);

  const [certLoading, setCertLoading] = useState(true);
  const [certEligibility, setCertEligibility] = useState<CertificateEligibility | null>(null);
  const [certificate, setCertificate] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    let cancelled = false;
    setCertLoading(true);
    api
      .getMyCertificate()
      .then((res) => {
        if (!cancelled) {
          setCertEligibility(res.eligibility);
          setCertificate(res.certificate);
          setCertLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCertLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [user.id, completedCount, portfolioSubmissionUrl, user.hasPremiumAccess]);

  const handleUpdateCertificateName = async (nextName: string) => {
    const res = await api.claimMyCertificate(nextName);
    setCertEligibility(res.eligibility);
    setCertificate(res.certificate);
  };

  const totalWorkshopActionsDone = WORKSHOP_META.reduce(
    (acc, w) => acc + (workshopProgress[w.lessonId]?.length || 0),
    0,
  );
  const liveUrlsSavedCount = WORKSHOP_META.filter((w) =>
    isSafeHttpUrl(workshopSubmissions[w.lessonId]?.liveUrl),
  ).length;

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
                <ArrowUpRight className="w-4 h-4" />
                Unlock Full Access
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
              <span>Builds &amp; Portfolio Deployed</span>
              <Award className="w-4 h-4 text-[#D9AE5F]" />
            </div>
            <p className="font-display text-4xl font-semibold tabular-nums text-white">
              {liveUrlsSavedCount}
              <span className="text-lg text-slate-500">/5</span>
            </p>
            <p className="text-xs text-slate-400 leading-relaxed tabular-nums">
              {totalWorkshopActionsDone} participatory workshop &amp; rubric steps checked off across Module 8 &amp; Module 9.
            </p>
            <button
              type="button"
              onClick={() => onOpenLesson('les-8-1')}
              className="text-xs font-medium text-[#E8C276] hover:underline cursor-pointer"
            >
              Open Module 8 Guided Builds →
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
                ? 'All 9 modules, 4 deep 6-stage client builds, and your Capstone Portfolio Assignment are unlocked.'
                : 'Module 0 & Module 1 are open. Upgrade anytime for lifetime access to all 9 modules and guided builds.'}
            </p>
          </div>
        </div>

        {/* Auto-Generated Certificate of Completion (100% Lessons + Portfolio URL Gate) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AE5F]">
                Verifiable Proof of Skills · Auto-Generated on Graduation
              </p>
              <h2 className="font-display text-2xl font-semibold text-white mt-0.5">
                Certificate of Completion
              </h2>
            </div>
            {certificate && !certificate.revoked && (
              <span className="font-mono text-xs text-emerald-300 tabular-nums">
                Issued · ID {certificate.certificateCode}
              </span>
            )}
          </div>

          {certLoading ? (
            <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 font-mono text-xs text-slate-400">
              Checking graduation progress...
            </div>
          ) : certificate && !certificate.revoked ? (
            <CertificateShowcase
              certificate={certificate}
              onOpenVerifyPage={onOpenVerifyPage}
              onUpdateRecipientName={handleUpdateCertificateName}
            />
          ) : (
            <div className="rounded-2xl border border-[#D9AE5F]/30 bg-[#0D1119] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Unlock Your Verifiable Certificate of Completion
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Your certificate automatically generates with a public verification link (
                    <span className="font-mono text-slate-300">/verify/IAM-...</span>) showing every skill learned and linking to your live portfolio once both graduation milestones below are complete.
                  </p>
                </div>
                {!user.hasPremiumAccess && (
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-4 py-2.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Unlock Full Masterclass
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Requirement 1: 100% Lessons */}
                <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                        {certEligibility?.allLessonsCompleted || percent === 100 ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        1. Complete 100% of Masterclass Lessons
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#E8C276]">
                        {completedCount}/{totalLessons} ({percent}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-[#D9AE5F]" style={{ width: `${percent}%` }} />
                    </div>
                    <p className="text-xs text-slate-400">
                      Mark every lesson across Modules 0–9 complete as you finish each reading and build.
                    </p>
                  </div>
                  {resumeLesson && percent < 100 && (
                    <button
                      type="button"
                      onClick={() => onOpenLesson(resumeLesson.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8C276] hover:text-white cursor-pointer"
                    >
                      Continue Next Lesson
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Requirement 2: Live Portfolio URL */}
                <div className="rounded-xl border border-white/10 bg-[#0A0D14] p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                        {hasPortfolioUrl ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        2. Submit Your Live Portfolio Website URL
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          hasPortfolioUrl ? 'text-emerald-300' : 'text-slate-400'
                        }`}
                      >
                        {hasPortfolioUrl ? 'Submitted' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {hasPortfolioUrl
                        ? `Saved: ${portfolioSubmissionUrl}`
                        : 'Deploy your Module 9 Capstone Portfolio website and save its live https:// link inside the Capstone Assignment workspace.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson('les-9-1')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8C276] hover:text-white cursor-pointer"
                  >
                    {hasPortfolioUrl ? 'Update Portfolio Submission' : 'Open Module 9 Portfolio Assignment'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 4 Guided Builds & Portfolio Assignment Tracker */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AE5F]">
                Hands-On Execution · Integrated Inside Learn
              </p>
              <h2 className="font-display text-2xl font-semibold text-white mt-0.5">
                Your 4 Guided Builds &amp; Portfolio Assignment
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400 tabular-nums">
              {liveUrlsSavedCount} / 5 live sites saved
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORKSHOP_META.map((item) => {
              const lessonObj = allLessons.find((l) => l.id === item.lessonId);
              const stepCount = workshopProgress[item.lessonId]?.length || 0;
              const sub = workshopSubmissions[item.lessonId];
              const pct = Math.min(100, Math.round((stepCount / item.expectedSteps) * 100));
              const hasLiveUrl = isSafeHttpUrl(sub?.liveUrl);

              return (
                <div
                  key={item.lessonId}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                    item.isAssignment
                      ? 'border-[#D9AE5F]/40 bg-[#111520]'
                      : 'border-white/10 bg-[#0D1119]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-[#E8C276]">{item.tag}</span>
                      <span className="tabular-nums text-slate-400">{pct}%</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400">
                      Brand: <span className="text-slate-200">{sub?.brandName || item.defaultBrand}</span>
                    </p>
                    {hasLiveUrl && sub?.liveUrl && (
                      <a
                        href={sub.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300 hover:text-emerald-200 pt-1 break-all"
                      >
                        <Globe className="w-3 h-3 shrink-0" />
                        Live Deployment
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-[#D9AE5F]" style={{ width: `${pct}%` }} />
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(item.lessonId)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8C276] hover:text-white cursor-pointer"
                    >
                      {lessonObj?.locked && !user.hasPremiumAccess
                        ? 'Unlock Workshop'
                        : stepCount > 0
                          ? item.isAssignment
                            ? 'Continue Portfolio Assignment'
                            : 'Continue 6-Stage Workshop'
                          : item.isAssignment
                            ? 'Start Portfolio Assignment'
                            : 'Start 6-Stage Workshop'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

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
