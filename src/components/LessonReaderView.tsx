import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  FileText,
  Lock,
  Menu,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import type {
  LessonPreview,
  PhilosophyBreakdown,
  PublicCourseData,
  UserProfile,
  WorkshopSubmission,
} from '../types/course';
import { GuidedBuildWorkshopView } from './GuidedBuildWorkshopView';
import { InteractiveDiagram } from './InteractiveDiagram';
import { InteractiveMockup } from './InteractiveMockups';
import {
  CopyablePromptCard,
  ImageWithFallback,
  KnowledgeCheckCard,
  OfficialDocsStrip,
  PromptComparisonCard,
  TroubleshootingQACard,
  YouTubeResourceCard,
} from './ReusableBlocks';

interface LessonReaderViewProps {
  course: PublicCourseData;
  user: UserProfile;
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => Promise<void>;
  onToggleWorkshopStep: (lessonId: string, stepKey: string) => Promise<void>;
  onSaveWorkshopSubmission: (
    lessonId: string,
    payload: Omit<WorkshopSubmission, 'updatedAt'>,
  ) => Promise<void>;
  onOpenCheckout: () => void;
}

const PHILOSOPHY_TABS: { key: keyof PhilosophyBreakdown; label: string }[] = [
  { key: 'whatItIs', label: 'What It Is' },
  { key: 'whyItMatters', label: 'Why It Matters' },
  { key: 'howItWorks', label: 'How It Works' },
  { key: 'whereItIsUsed', label: 'Where Used' },
  { key: 'howAiHelps', label: 'How AI Helps' },
  { key: 'whatCanGoWrong', label: 'What Goes Wrong' },
  { key: 'howToEvaluate', label: 'How to Evaluate' },
  { key: 'whenToUse', label: 'When to Use' },
];

const LESSON_FORMAT_BY_ID: Record<string, string> = {
  'les-0-1': 'Architecture Guide',
  'les-0-2': 'Strategy Guide',
  'les-1-1': 'Architecture Guide',
  'les-1-2': 'Security & Architecture',
  'les-1-3': 'Client Scoping Guide',
  'les-2-1': 'Frontend & UI Lab',
  'les-2-2': 'API & Database Guide',
  'les-3-1': 'Prompt Engineering Lab',
  'les-3-2': 'Prompt Teardown Lab',
  'les-3-3': 'Full-Experience Lab',
  'les-3-4': 'Website Cloning Workflow',
  'les-4-1': 'Stitch Design Lab',
  'les-4-2': 'Design Handoff Guide',
  'les-5-1': 'AI Studio Playbook',
  'les-6-1': 'Supabase & Email Guide',
  'les-6-2': 'Auth & Paystack Guide',
  'les-7-1': 'GitHub & Launch QA',
  'les-8-1': '6-Stage Workshop',
  'les-8-2': '6-Stage Workshop',
  'les-8-3': '6-Stage Workshop',
  'les-8-4': '6-Stage Workshop',
  'les-9-1': 'Capstone Assignment',
};

function getLessonFormatLabel(moduleNumber: number, lesson: LessonPreview): string {
  if (LESSON_FORMAT_BY_ID[lesson.id]) {
    return LESSON_FORMAT_BY_ID[lesson.id];
  }
  const titleLower = lesson.title.toLowerCase();
  if (lesson.content?.workshop || moduleNumber === 8 || titleLower.includes('workshop')) {
    return '6-Stage Workshop';
  }
  if (moduleNumber === 9 || titleLower.includes('capstone') || titleLower.includes('assignment')) {
    return 'Capstone Assignment';
  }
  if (titleLower.includes('prompt')) return 'Prompt Lab';
  if (titleLower.includes('stitch') || titleLower.includes('design')) return 'Design Lab';
  return 'Architecture Guide';
}

export const LessonReaderView: React.FC<LessonReaderViewProps> = ({
  course,
  user,
  activeLessonId,
  onSelectLesson,
  onToggleComplete,
  onToggleWorkshopStep,
  onSaveWorkshopSubmission,
  onOpenCheckout,
}) => {
  const [lesson, setLesson] = useState<LessonPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toggling, setToggling] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [philosophyTab, setPhilosophyTab] = useState<keyof PhilosophyBreakdown>('whatItIs');

  const flatLessons = course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleCode: m.code, moduleTitle: m.title })),
  );
  const currentIdx = flatLessons.findIndex((l) => l.id === activeLessonId);
  const prevLesson = currentIdx > 0 ? flatLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx >= 0 && currentIdx < flatLessons.length - 1 ? flatLessons[currentIdx + 1] : null;

  const activeModule = course.modules.find((m) => m.lessons.some((l) => l.id === activeLessonId));

  const [expandedModuleIds, setExpandedModuleIds] = useState<Record<string, boolean>>(() => {
    const initialId =
      course.modules.find((m) => m.lessons.some((l) => l.id === activeLessonId))?.id ??
      course.modules[0]?.id;
    return initialId ? { [initialId]: true } : {};
  });

  // Always keep the module containing the currently active lesson expanded
  useEffect(() => {
    if (activeModule?.id) {
      setExpandedModuleIds((prev) =>
        prev[activeModule.id] ? prev : { ...prev, [activeModule.id]: true },
      );
    }
  }, [activeModule?.id]);

  const toggleModuleExpanded = (moduleId: string) => {
    setExpandedModuleIds((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPhilosophyTab('whatItIs');

    api
      .getLesson(activeLessonId)
      .then((res) => {
        if (!cancelled) {
          setLesson(res.lesson);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load lesson.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeLessonId, user.hasPremiumAccess]);

  const isCompleted = user.completedLessonIds.includes(activeLessonId);
  const completedPercent =
    flatLessons.length > 0
      ? Math.round((user.completedLessonIds.length / flatLessons.length) * 100)
      : 0;
  const activeCheckoutPrice = course.pricing.introductoryOfferActive
    ? course.pricing.introductoryPriceNgn
    : course.pricing.standardPriceNgn;
  const hasIntroDiscount =
    course.pricing.introductoryOfferActive &&
    course.pricing.standardPriceNgn > activeCheckoutPrice;

  const handleToggle = async () => {
    setToggling(true);
    try {
      await onToggleComplete(activeLessonId);
    } finally {
      setToggling(false);
    }
  };

  const renderSidebarContent = () => (
    <div className="space-y-4">
      {/* Executive Progress Header */}
      <div className="pb-4 border-b border-white/10 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9AE5F] font-medium">
            Curriculum Navigation
          </p>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#E8C276]">
            {completedPercent}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full overflow-hidden learn-progress-track">
          <div
            className="h-full rounded-full learn-progress-fill transition-all duration-300"
            style={{ width: `${completedPercent}%` }}
          />
        </div>
        <p className="font-mono text-[11px] tabular-nums text-slate-400">
          {user.completedLessonIds.length} of {flatLessons.length} lessons completed
        </p>
      </div>

      {/* Collapsible Modules List */}
      <div className="space-y-2.5">
        {course.modules.map((mod) => {
          const isActiveModule = mod.id === activeModule?.id;
          const isExpanded = Boolean(expandedModuleIds[mod.id]);
          const completedInModule = mod.lessons.filter((l) =>
            user.completedLessonIds.includes(l.id),
          ).length;
          const isModuleComplete =
            mod.lessons.length > 0 && completedInModule === mod.lessons.length;
          const hasLockedLessons = mod.lessons.some((l) => !l.isFree && !user.hasPremiumAccess);
          const showModuleProTag = mod.number >= 2 && !user.hasPremiumAccess && hasLockedLessons;

          return (
            <div
              key={mod.id}
              className={`rounded-xl border transition-colors overflow-hidden ${
                isActiveModule ? 'learn-module-card-active' : 'learn-module-card'
              }`}
            >
              {/* Collapsible Module Header */}
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleModuleExpanded(mod.id)}
                className="w-full px-3.5 py-3 text-left flex items-start justify-between gap-2.5 hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-2 min-w-0 flex-1">
                  <span className="mt-0.5 text-slate-400 shrink-0">
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-[#D9AE5F]" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.16em] font-medium ${
                          isActiveModule ? 'text-[#E8C276]' : 'text-slate-400'
                        }`}
                      >
                        {mod.code}
                      </span>
                      {showModuleProTag && (
                        <span className="learn-badge-pro inline-flex items-center gap-1 rounded px-1.5 py-0.5 border font-mono text-[9px] uppercase tracking-[0.12em] font-semibold leading-none">
                          <Lock className="w-2.5 h-2.5 shrink-0" />
                          PRO
                        </span>
                      )}
                    </div>
                    <p className="font-display text-xs sm:text-[13px] font-semibold text-white leading-snug mt-1">
                      {mod.title}
                    </p>
                  </div>
                </div>

                {/* Completion Fraction */}
                <span
                  className={`font-mono text-[11px] tabular-nums shrink-0 mt-0.5 ${
                    isModuleComplete
                      ? 'text-emerald-400 font-semibold'
                      : isActiveModule
                        ? 'text-[#E8C276] font-medium'
                        : 'text-slate-400'
                  }`}
                >
                  {completedInModule}/{mod.lessons.length}
                </span>
              </button>

              {/* Expanded Lessons */}
              {isExpanded && (
                <div className="px-2 pb-2.5 pt-1.5 border-t border-white/10 space-y-1">
                  {mod.lessons.map((item) => {
                    const selected = item.id === activeLessonId;
                    const done = user.completedLessonIds.includes(item.id);
                    const locked = !item.isFree && !user.hasPremiumAccess;
                    const showFreeTag = item.isFree && (mod.number <= 1 || !user.hasPremiumAccess);
                    const formatLabel = getLessonFormatLabel(mod.number, item);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectLesson(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
                          selected
                            ? 'learn-lesson-active text-white'
                            : 'border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        {locked ? (
                          <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                        ) : done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              selected ? 'text-[#D9AE5F]' : 'text-slate-500'
                            }`}
                          />
                        )}

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-xs leading-snug ${
                                selected ? 'font-semibold text-white' : 'font-medium text-slate-200'
                              }`}
                            >
                              {item.title}
                            </span>

                            {showFreeTag ? (
                              <span className="learn-badge-free shrink-0 rounded px-1.5 py-0.5 border font-mono text-[9px] uppercase tracking-[0.12em] font-semibold leading-none mt-0.5">
                                FREE
                              </span>
                            ) : locked ? (
                              <span className="learn-badge-pro shrink-0 rounded px-1.5 py-0.5 border font-mono text-[9px] uppercase tracking-[0.12em] font-semibold leading-none mt-0.5">
                                PRO
                              </span>
                            ) : null}
                          </div>

                          <p
                            className={`font-mono text-[10.5px] tabular-nums leading-tight ${
                              selected
                                ? 'learn-lesson-meta-active text-[#E8C276]'
                                : 'learn-lesson-meta text-slate-400'
                            }`}
                          >
                            {item.durationMinutes} min • {formatLabel}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Compact Executive Upgrade Card for Free Users */}
      {!user.hasPremiumAccess && (
        <div className="pt-2">
          <div className="rounded-xl border border-[#D9AE5F]/40 bg-[#0D1119] p-4 space-y-3">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E8C276]">
                <Sparkles className="w-3 h-3 shrink-0" />
                Full Masterclass Pro
              </p>
              <h3 className="font-display text-sm font-semibold text-white leading-snug">
                Unlock All {flatLessons.length} Lessons &amp; 4 Client Builds
              </h3>
              <p className="text-[11.5px] text-slate-400 leading-relaxed">
                Get Modules 2–9, Paystack &amp; Supabase blueprints, Capstone review, and lifetime
                updates.
              </p>
            </div>

            <div className="flex items-baseline gap-2 pt-0.5 tabular-nums">
              {hasIntroDiscount && (
                <span className="font-mono text-xs text-slate-500 line-through">
                  ₦{course.pricing.standardPriceNgn.toLocaleString('en-NG')}
                </span>
              )}
              <span className="font-display text-lg font-semibold text-white">
                ₦{activeCheckoutPrice.toLocaleString('en-NG')}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                One-Time
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                onOpenCheckout();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-3.5 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Unlock Full Masterclass</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-[#07090D] min-h-[calc(100vh-4rem)] text-slate-100">
      {/* Mobile Sidebar Bar */}
      <div className="lg:hidden sticky top-16 z-30 border-b border-white/10 bg-[#0A0D14]/95 backdrop-blur-md px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="inline-flex items-center gap-2 text-xs font-medium text-white cursor-pointer"
        >
          <Menu className="w-4 h-4 text-[#D9AE5F]" />
          Browse Syllabus
        </button>
        <span className="font-mono text-[11px] tabular-nums text-slate-400">
          {currentIdx + 1} / {flatLessons.length}
        </span>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-80 max-w-[88vw] bg-[#0B0F17] border-r border-white/10 p-4 sm:p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-sm font-semibold text-white">Isaac Ameh Masterclass</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
          <div className="flex-1 bg-black/70" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-4">
          <div className="sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto pr-2 no-scrollbar">
            {renderSidebarContent()}
          </div>
        </aside>

        {/* Main Reading Column */}
        <main className="lg:col-span-8 max-w-4xl">
          {loading ? (
            <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-12 text-center text-sm text-slate-400 font-mono">
              Loading lesson workspace...
            </div>
          ) : error || !lesson ? (
            <div className="rounded-2xl border border-rose-400/30 bg-rose-950/20 p-8 text-sm text-rose-200">
              {error || 'Lesson could not be found.'}
            </div>
          ) : lesson.locked || !lesson.content ? (
            <div className="rounded-2xl border border-[#D9AE5F]/35 bg-[#0D1119] p-8 sm:p-12 text-center space-y-5">
              <div className="w-12 h-12 rounded-xl border border-[#D9AE5F]/40 bg-[#D9AE5F]/10 text-[#E8C276] flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D9AE5F]">
                {activeModule?.code} · Premium Masterclass Lesson
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">{lesson.title}</h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                {lesson.description}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-6 py-3.5 cursor-pointer"
                >
                  Unlock Full Masterclass
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                One-time lifetime payment of{' '}
                {course.pricing.introductoryOfferActive &&
                course.pricing.standardPriceNgn > course.pricing.introductoryPriceNgn ? (
                  <>
                    <span className="line-through text-slate-500 mr-1.5">
                      ₦{course.pricing.standardPriceNgn.toLocaleString('en-NG')}
                    </span>
                    <span className="text-[#E8C276] font-semibold">
                      ₦{course.pricing.introductoryPriceNgn.toLocaleString('en-NG')}
                    </span>
                  </>
                ) : (
                  <>₦{course.pricing.standardPriceNgn.toLocaleString('en-NG')}</>
                )}{' '}
                via Paystack · Promo codes accepted at checkout
              </p>
            </div>
          ) : (
            <article className="space-y-10 animate-fade-rise">
              {/* Lesson Header */}
              <header className="pb-8 border-b border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8C276]">
                    {activeModule?.code} · {lesson.durationMinutes} min read ·{' '}
                    {lesson.isFree ? 'Free Foundation' : 'Premium'}
                  </p>
                  <button
                    type="button"
                    disabled={toggling}
                    onClick={handleToggle}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isCompleted
                        ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
                        : 'bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {toggling ? 'Saving...' : isCompleted ? 'Completed' : 'Mark Lesson Complete'}
                  </button>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                  {lesson.title}
                </h1>
                <p className="text-base text-slate-300 leading-relaxed">{lesson.description}</p>

                {lesson.learningObjectives.length > 0 && (
                  <div className="rounded-xl border border-white/10 bg-[#0D1119] p-4 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F]">
                      What you will understand by the end of this lesson
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                      {lesson.learningObjectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2">
                          <span className="text-[#D9AE5F] mt-0.5">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </header>

              {/* Executive Summary */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                  <BookOpen className="w-4 h-4" />
                  Plain-English Briefing
                </div>
                <p className="text-base text-slate-200 leading-relaxed">{lesson.content.summary}</p>
              </section>

              {/* Deep 6-Stage Interactive Client Build Workshop or Capstone Assignment */}
              {lesson.content.workshop && (
                <GuidedBuildWorkshopView
                  lessonId={lesson.id}
                  workshop={lesson.content.workshop}
                  user={user}
                  onToggleWorkshopStep={onToggleWorkshopStep}
                  onSaveWorkshopSubmission={onSaveWorkshopSubmission}
                />
              )}

              {/* 8-Point Teaching Philosophy Explorer */}
              {lesson.content.philosophy && (
                <section className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
                  <div className="px-5 py-4 border-b border-white/10 bg-[#0A0D14]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
                      8-Point Understanding Breakdown
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Explore every dimension of this concept before prompting AI to implement it.
                    </p>
                  </div>
                  <div className="p-4 border-b border-white/10 flex flex-wrap gap-1.5 bg-[#090C13]">
                    {PHILOSOPHY_TABS.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setPhilosophyTab(tab.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          philosophyTab === tab.key
                            ? 'bg-[#D9AE5F] text-[#07090D] font-semibold'
                            : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <div className="p-6">
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {lesson.content.philosophy[philosophyTab]}
                    </p>
                  </div>
                </section>
              )}

              {/* Interactive Architecture Diagram */}
              {lesson.content.diagramType && <InteractiveDiagram type={lesson.content.diagramType} />}

              {/* Interactive UI Walkthrough Mockup */}
              {lesson.content.mockupType && <InteractiveMockup type={lesson.content.mockupType} />}

              {/* Instructor Uploaded Diagrams */}
              {lesson.content.uploadedDiagrams && lesson.content.uploadedDiagrams.length > 0 && (
                <section className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                    Instructor Visual Diagrams
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    {lesson.content.uploadedDiagrams.map((img) => (
                      <figure key={img.id} className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
                        <ImageWithFallback src={img.url} alt={img.caption} className="w-full max-h-[460px] object-contain bg-[#07090D]" />
                        <figcaption className="px-4 py-3 text-xs text-slate-400 border-t border-white/10">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {/* Key Concepts & Real-World Analogies */}
              {lesson.content.keyConcepts && lesson.content.keyConcepts.length > 0 && (
                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold text-white">Key Concepts &amp; Real-World Analogies</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {lesson.content.keyConcepts.map((item) => (
                      <div key={item.term} className="rounded-xl border border-white/10 bg-[#0D1119] p-5 space-y-2">
                        <h3 className="font-display text-base font-semibold text-[#E8C276]">{item.term}</h3>
                        <p className="text-sm text-slate-200 leading-relaxed">{item.definition}</p>
                        {item.analogy && (
                          <p className="text-xs text-slate-400 pt-2 border-t border-white/10 leading-relaxed">
                            <span className="font-mono text-[#D9AE5F] uppercase mr-1.5">Analogy:</span>
                            {item.analogy}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Before vs. After Prompt Comparison */}
              {lesson.content.promptComparison && (
                <PromptComparisonCard comparison={lesson.content.promptComparison} />
              )}

              {/* Step-by-Step Workflow */}
              {lesson.content.workflowSteps && lesson.content.workflowSteps.length > 0 && (
                <section className="space-y-4">
                  <h2 className="font-display text-xl font-semibold text-white">Directed Workflow Sequence</h2>
                  <div className="space-y-3">
                    {lesson.content.workflowSteps.map((step) => (
                      <div key={step.step} className="rounded-xl border border-white/10 bg-[#0D1119] p-4 flex items-start gap-4">
                        <span className="w-8 h-8 rounded-lg border border-[#D9AE5F]/40 bg-[#D9AE5F]/10 font-mono text-xs font-semibold tabular-nums text-[#E8C276] flex items-center justify-center shrink-0">
                          0{step.step}
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-semibold text-white">{step.title}</h3>
                          <p className="text-sm text-slate-300 mt-1 leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Real World Example */}
              {lesson.content.realWorldExample && (
                <section className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
                    Real Client Scenario
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {lesson.content.realWorldExample.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {lesson.content.realWorldExample.scenario}
                  </p>
                  <p className="text-sm text-emerald-300 pt-2 border-t border-white/10 leading-relaxed">
                    <span className="font-mono text-xs uppercase mr-2 text-emerald-400">Outcome:</span>
                    {lesson.content.realWorldExample.outcome}
                  </p>
                </section>
              )}

              {/* Stack Overflow-style Troubleshooting Q&A */}
              {lesson.content.troubleshootingQA && lesson.content.troubleshootingQA.length > 0 && (
                <section className="space-y-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                      Troubleshooting Archive
                    </p>
                    <h2 className="font-display text-xl font-semibold text-white mt-1">
                      Real developer questions &amp; plain-English fixes
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {lesson.content.troubleshootingQA.map((qa) => (
                      <TroubleshootingQACard key={qa.id} qa={qa} />
                    ))}
                  </div>
                </section>
              )}

              {/* Copyable Prompts */}
              {lesson.content.prompts && lesson.content.prompts.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#D9AE5F]" />
                    <h2 className="font-display text-xl font-semibold text-white">Ready-to-Use AI Prompt Templates</h2>
                  </div>
                  <div className="space-y-4">
                    {lesson.content.prompts.map((pt) => (
                      <CopyablePromptCard key={pt.id} template={pt} />
                    ))}
                  </div>
                </section>
              )}

              {/* Warnings & Common Mistakes */}
              {((lesson.content.warnings && lesson.content.warnings.length > 0) ||
                (lesson.content.commonMistakes && lesson.content.commonMistakes.length > 0)) && (
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lesson.content.warnings && lesson.content.warnings.length > 0 && (
                    <div className="rounded-xl border border-amber-400/25 bg-amber-950/15 p-5 space-y-2.5">
                      <p className="font-mono text-xs uppercase tracking-wider text-amber-300 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Production Guardrails
                      </p>
                      <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                        {lesson.content.warnings.map((w) => (
                          <li key={w} className="flex items-start gap-2">
                            <span className="text-amber-300 mt-0.5">•</span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {lesson.content.commonMistakes && lesson.content.commonMistakes.length > 0 && (
                    <div className="rounded-xl border border-rose-400/25 bg-rose-950/15 p-5 space-y-2.5">
                      <p className="font-mono text-xs uppercase tracking-wider text-rose-300">
                        Common Beginner Traps
                      </p>
                      <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                        {lesson.content.commonMistakes.map((m) => (
                          <li key={m} className="flex items-start gap-2">
                            <span className="text-rose-300 mt-0.5">•</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              )}

              {/* Practical Exercise */}
              {lesson.content.practicalExercise && (
                <section className="rounded-2xl border border-[#D9AE5F]/30 bg-[#0D1119] p-6 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#E8C276]">
                    <Wrench className="w-4 h-4" />
                    Hands-On Exercise
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {lesson.content.practicalExercise.title}
                  </h3>
                  <ol className="space-y-2 text-sm text-slate-300">
                    {lesson.content.practicalExercise.instructions.map((ins, i) => (
                      <li key={ins} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#E8C276] tabular-nums mt-0.5">{i + 1}.</span>
                        <span>{ins}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="text-xs text-emerald-300 pt-3 border-t border-white/10">
                    <span className="font-mono uppercase mr-1.5">Expected result:</span>
                    {lesson.content.practicalExercise.expectedResult}
                  </p>
                </section>
              )}

              {/* Knowledge Checks */}
              {lesson.content.knowledgeChecks && lesson.content.knowledgeChecks.length > 0 && (
                <section className="space-y-4">
                  {lesson.content.knowledgeChecks.map((check) => (
                    <KnowledgeCheckCard key={check.id} check={check} />
                  ))}
                </section>
              )}

              {/* Official Verified Documentation Links */}
              {lesson.content.officialDocs && lesson.content.officialDocs.length > 0 && (
                <OfficialDocsStrip docs={lesson.content.officialDocs} />
              )}

              {/* Verified YouTube Lesson-Matched Video Companions */}
              {activeModule &&
                (() => {
                  const lessonVideos = activeModule.videos.filter(
                    (v) => !v.lessonId || v.lessonId === lesson.id,
                  );
                  if (lessonVideos.length === 0) return null;
                  return (
                    <section className="space-y-4 pt-4 border-t border-white/10">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                          Verified Video Companions · Matched to This Lesson
                        </p>
                        <h2 className="font-display text-xl font-semibold text-white mt-1">
                          Watch walkthroughs on this exact topic
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {lessonVideos.map((v) => (
                          <YouTubeResourceCard key={v.id} video={v} />
                        ))}
                      </div>
                    </section>
                  );
                })()}

              {/* Key Takeaways */}
              {lesson.content.takeaways && lesson.content.takeaways.length > 0 && (
                <section className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                    Key Takeaways
                  </p>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {lesson.content.takeaways.map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Prev / Next Navigation */}
              <nav className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {prevLesson ? (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(prevLesson.id)}
                    className="rounded-xl border border-white/10 bg-[#0D1119] hover:border-[#D9AE5F]/50 px-4 py-3 text-left flex items-center gap-3 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">Previous</p>
                      <p className="text-xs font-medium text-white truncate">{prevLesson.title}</p>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextLesson.id)}
                    className="rounded-xl border border-[#D9AE5F]/40 bg-[#D9AE5F]/10 hover:bg-[#D9AE5F]/20 px-4 py-3 text-right flex items-center justify-end gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#E8C276]">Next Lesson</p>
                      <p className="text-xs font-medium text-white truncate">{nextLesson.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#E8C276] shrink-0" />
                  </button>
                )}
              </nav>
            </article>
          )}
        </main>
      </div>
    </div>
  );
};
