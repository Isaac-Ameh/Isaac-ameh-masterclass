import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lock,
  Play,
  ShieldAlert,
} from 'lucide-react';
import type { PublicCourseData, UserProfile } from '../types/course';
import { formatNaira, ImageWithFallback } from './ReusableBlocks';

interface HomepageViewProps {
  course: PublicCourseData;
  user: UserProfile | null;
  onOpenLesson: (lessonId: string) => void;
  onOpenProjects: (projectId?: string) => void;
  onOpenCheckout: () => void;
  onOpenAuth: () => void;
}

const TOOLS_TAUGHT = [
  { name: 'ChatGPT, Claude & Gemini', role: 'Client discovery, structured planning, prompt engineering & critique' },
  { name: 'Google Stitch', role: 'UI/UX design direction, visual hierarchy & screen references' },
  { name: 'Google AI Studio', role: 'Iterative web building, responsive layouts & component refinement' },
  { name: 'Supabase & PostgreSQL', role: 'Relational tables, SQL fundamentals & persistent business records' },
  { name: 'Clerk & Server Auth', role: 'User accounts, roles, permissions & protected dashboards' },
  { name: 'GitHub, Paystack & Resend', role: 'Version control, Nigerian NGN payments, deployment & transactional email' },
];

const AUDIENCE_LIST = [
  {
    title: 'Complete Beginners with Zero Coding Background',
    detail: 'Learn how websites actually work using plain analogies, visual diagrams, and structured direction instead of syntax drills.',
  },
  {
    title: 'Freelancers & Aspiring Digital Builders',
    detail: 'Deliver polished portfolios, barbing salon sites, restaurant menus, and school portals rapidly for paying clients.',
  },
  {
    title: 'Founders & Small Business Owners',
    detail: 'Prototype MVPs, landing pages, and internal management tools fast—while knowing exactly when to hire a senior engineer.',
  },
];

export function HomepageView({
  course,
  user,
  onOpenLesson,
  onOpenProjects,
  onOpenCheckout,
  onOpenAuth,
}: HomepageViewProps) {
  const [expandedModuleIds, setExpandedModuleIds] = useState<string[]>([
    'mod-0-intro',
    'mod-1-foundations',
  ]);

  const toggleModule = (id: string) => {
    setExpandedModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const freeLessons = course.modules.flatMap((m) => m.lessons.filter((l) => l.isFree));
  const firstFreeLessonId = freeLessons[0]?.id || course.modules[0]?.lessons[0]?.id || 'les-0-1';

  const activePrice = course.pricing.introductoryOfferActive
    ? course.pricing.introductoryPriceNgn
    : course.pricing.standardPriceNgn;

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-sm font-medium text-[#1D4ED8]">
                  Principles-First AI Website Development Academy
                </p>
                <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 leading-[1.08] max-w-2xl">
                  Build Professional Websites with AI — Without Memorising Code Syntax
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Learn how websites truly work from the perspective of someone directing AI. Go from raw client idea to structured plan, Google Stitch visual design, Google AI Studio build, database integration, testing, and live launch.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenLesson(firstFreeLessonId)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Start Free Lesson Preview</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {user?.hasPremiumAccess ? (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(user.lastLessonId || firstFreeLessonId)}
                    className="px-5 py-3 text-sm font-medium text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Continue Learning
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="px-5 py-3 text-sm font-medium text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Unlock Full Course ({formatNaira(activePrice)})
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 pt-2">
                <span>Zero prior coding required</span>
                <span aria-hidden="true">·</span>
                <span>{freeLessons.length} free introductory lessons</span>
                <span aria-hidden="true">·</span>
                <span>Server-verified Paystack NGN checkout</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src="/src/assets/images/hero_academy_studio_1798072657316.jpg"
                  alt="Architectural desk with website layout wireframes and laptop"
                  fallbackTitle="Blueprint Academy Studio"
                  fallbackSubtitle="Plan, design, build, verify, and deploy modern client websites."
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-column overview strip below hero split */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-2xl font-display font-bold text-slate-900 tabular-nums">
                {course.modules.length} Modules
              </p>
              <p className="text-xs text-slate-500 mt-1">Foundations through GitHub &amp; launch</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-slate-900 tabular-nums">
                {course.projects.length} Client Projects
              </p>
              <p className="text-xs text-slate-500 mt-1">Salon, Restaurant, School, Manager &amp; Portfolio</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-slate-900 tabular-nums">
                7 Live Diagrams
              </p>
              <p className="text-xs text-slate-500 mt-1">Interactive visualizers replacing walls of text</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-slate-900 tabular-nums">
                {formatNaira(course.pricing.standardPriceNgn)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Standard fee · First-student rate {formatNaira(course.pricing.introductoryPriceNgn)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Introduction Section */}
      <section className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium text-[#1D4ED8]">Course Introduction</p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-tight">
              Understanding the Itty-Gritty of Website Development with AI
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              This is not a traditional coding bootcamp. We teach understanding before implementation—so you know what every part of a website does, why it matters, how to direct AI cleanly, and how to judge whether the result is truly ready for a client.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenLesson('les-0-1')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
              >
                <span>Read the free introductory chapter</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="text-base font-semibold text-slate-900">Where AI-Assisted Building Excels</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ideal for rapid prototyping, MVPs, personal portfolios, product landing pages, small business websites (salons, restaurants, academies), and meeting urgent client turnaround deadlines.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
                <h3 className="text-base font-semibold text-slate-900">Every Module’s 8-Point Framework</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every concept covers: what it is, why it matters, how it works, where it is used, how AI helps, what can go wrong, how to evaluate the output, and when to apply it in real projects.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FFFBEB] border border-[#B45309]/25 flex items-start gap-3.5">
              <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-900">
                  Honest Engineering Responsibility
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  AI-generated websites are not automatically secure, reliable, or production-ready. Sensitive or high-risk applications—such as financial ledgers, healthcare records, or regulated enterprise platforms—require experienced software engineering review and rigorous security practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Taught in the Course */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-16">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#1D4ED8] mb-2">Modern Workflow Stack</p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
              Tools &amp; Services Taught in the Course
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Learn how industry tools connect cleanly—focusing on purpose, safe configuration, and client delivery rather than memorising raw syntax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS_TAUGHT.map((tool, index) => (
              <div key={tool.name} className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC]/60">
                <p className="text-xs font-mono text-slate-400 mb-2">0{index + 1}</p>
                <h3 className="text-base font-semibold text-slate-900">{tool.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{tool.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Curriculum Preview */}
      <section id="curriculum-preview" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8] mb-2">Full Syllabus</p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
              Complete Curriculum Preview
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Explore every module and learning objective upfront. Start with the free introductory lessons before deciding to unlock the complete course.
            </p>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {course.modules.length} modules <span aria-hidden="true">·</span> {totalLessons} lessons{' '}
            <span aria-hidden="true">·</span> {freeLessons.length} free previews
          </p>
        </div>

        <div className="space-y-3">
          {course.modules.map((mod) => {
            const isOpen = expandedModuleIds.includes(mod.id);
            const freeCount = mod.lessons.filter((l) => l.isFree).length;
            return (
              <div key={mod.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                      <span className="font-semibold text-[#1D4ED8]">{mod.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{mod.lessons.length} lessons</span>
                      {freeCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#047857] font-medium">{freeCount} free preview</span>
                        </>
                      )}
                      {mod.videos.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{mod.videos.length} video resource{mod.videos.length > 1 ? 's' : ''}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-slate-900">{mod.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{mod.subtitle}</p>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                      {mod.lessons.map((lesson) => {
                        const completed = user?.completedLessonIds.includes(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => onOpenLesson(lesson.id)}
                            className="w-full px-4 py-3.5 text-left bg-white hover:bg-slate-50 transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                          >
                            <div className="flex items-start gap-3 min-w-0 flex-1">
                              {completed ? (
                                <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                              ) : lesson.locked ? (
                                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                              ) : (
                                <Play className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                              )}
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-900">{lesson.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{lesson.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 text-xs shrink-0">
                              <span className="text-slate-500 tabular-nums">{lesson.durationMinutes} min</span>
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              {lesson.isFree ? (
                                <span className="font-medium text-[#047857]">Free Preview</span>
                              ) : lesson.locked ? (
                                <span className="font-medium text-slate-500">Premium</span>
                              ) : (
                                <span className="font-medium text-[#1D4ED8]">Unlocked</span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Practical Projects Showcase */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1D4ED8] mb-2">Module 8 Capstone Track</p>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                Five Real-World Practical Projects
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Progress systematically from a local service website to a database-backed restaurant, an institutional school CMS, a role-based management app, and your own portfolio.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenProjects()}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer whitespace-nowrap"
            >
              <span>Explore All 5 Project Briefs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {course.projects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onOpenProjects(proj.id)}
                className="text-left rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 transition-colors flex flex-col cursor-pointer group"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  {proj.imageUrl ? (
                    <ImageWithFallback
                      src={proj.imageUrl}
                      alt={proj.title}
                      fallbackTitle={proj.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0F172A] text-white p-6 flex flex-col justify-between">
                      <p className="text-xs font-mono text-slate-400">Capstone Independent Build</p>
                      <div>
                        <p className="text-lg font-display font-semibold">Professional Portfolio</p>
                        <p className="text-xs text-slate-300 mt-1">
                          Discovery → Stitch Design → AI Studio → GitHub → Live Domain
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      Project 0{proj.order} <span aria-hidden="true">·</span> {proj.level}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900 mt-1">{proj.title.replace(/^Project \d+:\s*|^Final Project:\s*/, '')}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{proj.subtitle}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8]">
                    Inspect 10-Part Project Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Course Is For + Pricing & Enrolment */}
      <section className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] mb-2">Who This Course Is For</p>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                Built for Practical Thinkers, Not Syntax Memorisers
              </h2>
            </div>
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {AUDIENCE_LIST.map((item) => (
                <div key={item.title} className="py-5">
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">Transparent Nigerian Pricing</p>
                <h3 className="text-2xl font-display font-bold text-slate-900 mt-1">
                  Full Academy Access
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Start with free lessons immediately. Upgrade once via server-verified Paystack checkout—or receive discounted founding enrolment directly from the instructor.
                </p>
              </div>

              <div className="py-5 border-y border-slate-200 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="text-4xl font-display font-bold text-slate-900 tabular-nums">
                    {formatNaira(activePrice)}
                  </span>
                  <span className="text-xs text-slate-500 ml-2">one-time NGN payment</span>
                </div>
                <div className="text-xs text-slate-600">
                  First-student founding rate:{' '}
                  <span className="font-mono font-semibold text-[#047857] tabular-nums">
                    {formatNaira(course.pricing.introductoryPriceNgn)}
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  <span>Full access to all 8 modules, interactive diagrams, and copyable prompt library</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  <span>All 5 progressive practical projects with testing checklists and deployment guides</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  <span>Curated, verified YouTube learning resources and ongoing curriculum additions</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {user?.hasPremiumAccess ? (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(user.lastLessonId || firstFreeLessonId)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Enter Learning Environment</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onOpenCheckout}
                      className="flex-1 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                    >
                      Enrol Now ({formatNaira(activePrice)})
                    </button>
                    <button
                      type="button"
                      onClick={user ? () => onOpenLesson(firstFreeLessonId) : onOpenAuth}
                      className="px-5 py-3 text-sm font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
                    >
                      {user ? 'Try Free Lesson' : 'Create Free Account'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
