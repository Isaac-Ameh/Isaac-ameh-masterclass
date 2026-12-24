import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Lightbulb,
  Lock,
  Menu,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import type { LessonPreview, PublicCourseData, UserProfile } from '../types/course';
import { InteractiveDiagram } from './InteractiveDiagram';
import {
  CopyablePromptCard,
  formatNaira,
  ImageWithFallback,
  KnowledgeCheckCard,
  YouTubeResourceCard,
} from './ReusableBlocks';

interface LessonReaderViewProps {
  course: PublicCourseData;
  selectedLessonId: string;
  user: UserProfile | null;
  onSelectLesson: (lessonId: string) => void;
  onUserUpdated: (user: UserProfile) => void;
  onOpenCheckout: () => void;
  onOpenAuth: () => void;
}

const PHILOSOPHY_TABS = [
  { key: 'whatItIs', label: 'What it is' },
  { key: 'whyItMatters', label: 'Why it matters' },
  { key: 'howItWorks', label: 'How it works' },
  { key: 'whereItIsUsed', label: 'Where it’s used' },
  { key: 'howAiHelps', label: 'How AI helps' },
  { key: 'whatCanGoWrong', label: 'What can go wrong' },
  { key: 'howToEvaluate', label: 'How to evaluate' },
  { key: 'whenToUse', label: 'When to use' },
] as const;

export function LessonReaderView({
  course,
  selectedLessonId,
  user,
  onSelectLesson,
  onUserUpdated,
  onOpenCheckout,
  onOpenAuth,
}: LessonReaderViewProps) {
  const [lesson, setLesson] = useState<LessonPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [expandedModules, setExpandedModules] = useState<string[]>(() =>
    course.modules.map((m) => m.id),
  );
  const [activePhilosophyTab, setActivePhilosophyTab] =
    useState<(typeof PHILOSOPHY_TABS)[number]['key']>('whatItIs');
  const [togglingProgress, setTogglingProgress] = useState(false);

  const flatLessons = course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleTitle: m.title, moduleCode: m.code })),
  );
  const currentIndex = flatLessons.findIndex((l) => l.id === selectedLessonId);
  const prevLesson = currentIndex > 0 ? flatLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < flatLessons.length - 1 ? flatLessons[currentIndex + 1] : null;

  const currentModule = course.modules.find((m) => m.lessons.some((l) => l.id === selectedLessonId));

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setActivePhilosophyTab('whatItIs');
    api
      .getLesson(selectedLessonId)
      .then((res) => {
        if (active) setLesson(res.lesson);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load lesson.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedLessonId, user?.hasPremiumAccess, user?.id]);

  const toggleModuleGroup = (id: string) => {
    setExpandedModules((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleToggleComplete = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!lesson || lesson.locked) return;
    setTogglingProgress(true);
    try {
      const res = await api.toggleLessonProgress(lesson.id);
      onUserUpdated(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update lesson completion.');
    } finally {
      setTogglingProgress(false);
    }
  };

  const isCompleted = Boolean(user && lesson && user.completedLessonIds.includes(lesson.id));
  const completedCount = user?.completedLessonIds.length ?? 0;
  const progressPct = flatLessons.length > 0 ? Math.round((completedCount / flatLessons.length) * 100) : 0;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
          <span className="font-semibold text-slate-900">Course Curriculum</span>
          <span className="font-mono tabular-nums">{progressPct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-[#1D4ED8] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-2 tabular-nums">
          {completedCount} of {flatLessons.length} lessons completed
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {course.modules.map((mod) => {
          const isOpen = expandedModules.includes(mod.id);
          return (
            <div key={mod.id} className="rounded-lg">
              <button
                type="button"
                onClick={() => toggleModuleGroup(mod.id)}
                className="w-full px-2.5 py-2 text-left flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-md cursor-pointer"
              >
                <span className="truncate">
                  {mod.code}: {mod.title}
                </span>
                {isOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="mt-1 space-y-0.5 pl-1">
                  {mod.lessons.map((l) => {
                    const active = l.id === selectedLessonId;
                    const done = user?.completedLessonIds.includes(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => {
                          onSelectLesson(l.id);
                          setSidebarOpenMobile(false);
                        }}
                        className={`w-full px-3 py-2 rounded-md text-left text-xs flex items-start gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5" />
                        ) : l.locked ? (
                          <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        ) : (
                          <BookOpen className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <span className="leading-snug flex-1">{l.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const activeAmount = course.pricing.introductoryOfferActive
    ? course.pricing.introductoryPriceNgn
    : course.pricing.standardPriceNgn;

  return (
    <div className="min-h-[calc(100vh-65px)] flex bg-[#F8FAFC]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-80 shrink-0 bg-white border-r border-slate-200 sticky top-[65px] h-[calc(100vh-65px)]">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-80 max-w-[85vw] bg-white h-full shadow-xl flex flex-col">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Curriculum</span>
              <button
                type="button"
                onClick={() => setSidebarOpenMobile(false)}
                className="p-1.5 text-slate-500 cursor-pointer"
                aria-label="Close curriculum drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </div>
          <button
            type="button"
            aria-label="Close overlay"
            className="flex-1 bg-slate-950/40"
            onClick={() => setSidebarOpenMobile(false)}
          />
        </div>
      )}

      {/* Main Lesson Reading Column */}
      <main className="flex-1 min-w-0">
        <div className="max-w-4xl mx-auto px-6 py-8 lg:py-12">
          <div className="lg:hidden mb-6">
            <button
              type="button"
              onClick={() => setSidebarOpenMobile(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>Browse Curriculum ({flatLessons.length} lessons)</span>
            </button>
          </div>

          {loading ? (
            <div className="p-10 rounded-xl border border-slate-200 bg-white text-sm text-slate-500">
              Loading lesson content...
            </div>
          ) : error || !lesson ? (
            <div className="p-8 rounded-xl border border-[#BE123C]/25 bg-[#FFF1F2] text-sm text-[#BE123C]">
              {error || 'Lesson could not be found.'}
            </div>
          ) : (
            <article className="space-y-8">
              {/* Lesson Header */}
              <header className="space-y-4 pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#1D4ED8]">{currentModule?.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentModule?.title}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{lesson.durationMinutes} min read</span>
                  <span aria-hidden="true">·</span>
                  <span className={lesson.isFree ? 'text-[#047857] font-medium' : 'text-slate-600 font-medium'}>
                    {lesson.isFree ? 'Free Lesson' : lesson.locked ? 'Premium Lesson (Locked)' : 'Premium Unlocked'}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                  {lesson.title}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-3xl">{lesson.description}</p>
              </header>

              {/* Learning Objectives (Visible for both free and locked previews) */}
              {lesson.learningObjectives.length > 0 && (
                <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                  <h2 className="text-sm font-semibold text-slate-900">Learning Objectives</h2>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {lesson.learningObjectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* SERVER-ENFORCED LOCKED STATE */}
              {lesson.locked || !lesson.content ? (
                <section className="rounded-xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-5">
                  <div className="w-12 h-12 rounded-xl bg-[#FFFBEB] border border-[#B45309]/25 text-[#B45309] flex items-center justify-center mx-auto">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="max-w-lg mx-auto space-y-2">
                    <p className="text-xs font-semibold text-[#B45309]">Premium Course Content</p>
                    <h2 className="text-2xl font-display font-bold text-slate-900">
                      Unlock Full Access to Read This Lesson
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      This lesson is protected on the server for enrolled students. Unlock the complete course once to access all 8 modules, interactive architecture diagrams, prompt templates, and all 5 practical projects.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onOpenCheckout}
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                    >
                      Unlock Full Course ({formatNaira(activeAmount)})
                    </button>
                    {!user && (
                      <button
                        type="button"
                        onClick={onOpenAuth}
                        className="px-5 py-3 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
                      >
                        Already Enrolled? Sign In
                      </button>
                    )}
                  </div>
                </section>
              ) : (
                /* UNLOCKED FULL INTERACTIVE LESSON EXPERIENCE */
                <div className="space-y-8">
                  {lesson.status === 'outline' && (
                    <div className="p-4 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8]/20 text-xs text-slate-700">
                      <span className="font-semibold text-[#1D4ED8]">Curriculum Outline Notice:</span>{' '}
                      This lesson outline is preserved directly from the course blueprint and can be expanded anytime from the Admin Studio.
                    </div>
                  )}

                  {/* Summary */}
                  <section className="rounded-xl border border-slate-200 bg-white p-6">
                    <p className="text-xs font-medium text-slate-500 mb-2">Core Perspective</p>
                    <p className="text-base text-slate-800 leading-relaxed">{lesson.content.summary}</p>
                  </section>

                  {/* 8-Point Teaching Philosophy Interactive Tabs */}
                  {lesson.content.philosophy && (
                    <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
                        <p className="text-xs font-medium text-slate-500">Understanding Before Implementation</p>
                        <h2 className="text-base font-semibold text-slate-900">
                          8-Point Concept Breakdown
                        </h2>
                      </div>
                      <div className="px-6 pt-4 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto pb-3">
                        {PHILOSOPHY_TABS.map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setActivePhilosophyTab(tab.key)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              activePhilosophyTab === tab.key
                                ? 'bg-[#1D4ED8] text-white'
                                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                      <div className="p-6">
                        <p className="text-xs font-semibold text-[#1D4ED8] mb-2">
                          {PHILOSOPHY_TABS.find((t) => t.key === activePhilosophyTab)?.label}
                        </p>
                        <p className="text-base text-slate-800 leading-relaxed">
                          {lesson.content.philosophy[activePhilosophyTab]}
                        </p>
                      </div>
                    </section>
                  )}

                  {/* Interactive Architecture Diagram */}
                  {lesson.content.diagramType && (
                    <section>
                      <InteractiveDiagram type={lesson.content.diagramType} />
                    </section>
                  )}

                  {/* Instructor-Uploaded Visual Diagrams */}
                  {lesson.content.uploadedDiagrams && lesson.content.uploadedDiagrams.length > 0 && (
                    <section className="space-y-4">
                      <h2 className="text-lg font-display font-semibold text-slate-900">
                        Visual Diagrams &amp; Screenshots
                      </h2>
                      <div className="grid grid-cols-1 gap-4">
                        {lesson.content.uploadedDiagrams.map((img) => (
                          <figure
                            key={img.id}
                            className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                          >
                            <ImageWithFallback
                              src={img.url}
                              alt={img.caption}
                              fallbackTitle={img.caption}
                              className="w-full max-h-[460px] object-contain bg-slate-50"
                            />
                            <figcaption className="px-5 py-3 text-xs text-slate-600 border-t border-slate-100">
                              {img.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Key Concepts & Simple Definitions */}
                  {lesson.content.keyConcepts.length > 0 && (
                    <section className="space-y-4">
                      <h2 className="text-lg font-display font-semibold text-slate-900">
                        Key Concepts &amp; Plain-English Definitions
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {lesson.content.keyConcepts.map((item) => (
                          <div key={item.term} className="p-5 rounded-xl border border-slate-200 bg-white space-y-2">
                            <h3 className="text-sm font-semibold text-slate-900">{item.term}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
                            {item.analogy && (
                              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                                <span className="font-semibold text-slate-700">Real-world analogy:</span> {item.analogy}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Step-by-Step Workflow */}
                  {lesson.content.workflowSteps && lesson.content.workflowSteps.length > 0 && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                      <h2 className="text-lg font-display font-semibold text-slate-900">
                        Step-by-Step Workflow
                      </h2>
                      <ol className="space-y-4">
                        {lesson.content.workflowSteps.map((s) => (
                          <li key={s.step} className="flex items-start gap-4">
                            <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                              0{s.step}
                            </span>
                            <div>
                              <h3 className="text-sm font-semibold text-slate-900">{s.title}</h3>
                              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">{s.description}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {/* Real-World Example */}
                  {lesson.content.realWorldExample && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[#1D4ED8]">
                        <Lightbulb className="w-4 h-4" />
                        <span className="text-xs font-semibold">Real-World Client Example</span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {lesson.content.realWorldExample.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        <span className="font-semibold text-slate-800">Scenario:</span>{' '}
                        {lesson.content.realWorldExample.scenario}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        <span className="font-semibold text-slate-900">Practical Decision:</span>{' '}
                        {lesson.content.realWorldExample.outcome}
                      </p>
                    </section>
                  )}

                  {/* Copyable AI Prompts */}
                  {lesson.content.prompts && lesson.content.prompts.length > 0 && (
                    <section className="space-y-4">
                      <h2 className="text-lg font-display font-semibold text-slate-900">
                        Copyable AI Prompt Templates
                      </h2>
                      {lesson.content.prompts.map((prompt) => (
                        <CopyablePromptCard key={prompt.id} prompt={prompt} />
                      ))}
                    </section>
                  )}

                  {/* Important Warnings & Common Mistakes */}
                  {((lesson.content.warnings && lesson.content.warnings.length > 0) ||
                    (lesson.content.commonMistakes && lesson.content.commonMistakes.length > 0)) && (
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {lesson.content.warnings && lesson.content.warnings.length > 0 && (
                        <div className="p-6 rounded-xl border border-[#B45309]/30 bg-[#FFFBEB] space-y-3">
                          <div className="flex items-center gap-2 text-[#B45309]">
                            <AlertTriangle className="w-4 h-4" />
                            <h3 className="text-sm font-semibold">Important Warning</h3>
                          </div>
                          <ul className="space-y-2 text-sm text-slate-800 leading-relaxed">
                            {lesson.content.warnings.map((w) => (
                              <li key={w}>{w}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {lesson.content.commonMistakes && lesson.content.commonMistakes.length > 0 && (
                        <div className="p-6 rounded-xl border border-[#BE123C]/25 bg-[#FFF1F2]/70 space-y-3">
                          <h3 className="text-sm font-semibold text-[#BE123C]">Common Beginner Mistakes</h3>
                          <ul className="space-y-2 text-sm text-slate-800 leading-relaxed list-disc pl-4">
                            {lesson.content.commonMistakes.map((m) => (
                              <li key={m}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>
                  )}

                  {/* Practical Exercise */}
                  {lesson.content.practicalExercise && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[#047857]">
                        <ClipboardCheck className="w-4 h-4" />
                        <span className="text-xs font-semibold">Hands-On Practical Exercise</span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {lesson.content.practicalExercise.title}
                      </h3>
                      <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
                        {lesson.content.practicalExercise.instructions.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                      <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
                        <span className="font-semibold text-slate-800">Expected Outcome:</span>{' '}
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

                  {/* Lesson Takeaways */}
                  {lesson.content.takeaways.length > 0 && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                      <h2 className="text-sm font-semibold text-slate-900">Lesson Summary &amp; Key Takeaways</h2>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {lesson.content.takeaways.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Recommended YouTube Resources for Current Module */}
                  {currentModule && currentModule.videos.length > 0 && (
                    <section className="space-y-4 pt-2">
                      <div>
                        <p className="text-xs font-medium text-slate-500">External Study Materials</p>
                        <h2 className="text-lg font-display font-semibold text-slate-900">
                          Recommended YouTube Videos for {currentModule.code}
                        </h2>
                      </div>
                      <div className="space-y-4">
                        {currentModule.videos.map((vid) => (
                          <YouTubeResourceCard key={vid.id} video={vid} />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Completion & Lesson Navigation Bar */}
                  <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      disabled={togglingProgress}
                      onClick={handleToggleComplete}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        isCompleted
                          ? 'bg-[#ECFDF5] text-[#047857] border border-[#047857]/30'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {isCompleted ? 'Completed — Click to Undo' : user ? 'Mark Lesson Complete' : 'Sign In to Track Progress'}
                      </span>
                    </button>

                    <div className="flex items-center gap-3">
                      {prevLesson && (
                        <button
                          type="button"
                          onClick={() => onSelectLesson(prevLesson.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Previous</span>
                        </button>
                      )}
                      {nextLesson && (
                        <button
                          type="button"
                          onClick={() => onSelectLesson(nextLesson.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer whitespace-nowrap"
                        >
                          <span>Next Lesson</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </footer>
                </div>
              )}
            </article>
          )}
        </div>
      </main>
    </div>
  );
}
