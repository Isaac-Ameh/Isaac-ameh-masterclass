import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  Tag,
} from 'lucide-react';
import type { PublicCourseData, UserProfile } from '../types/course';
import { InteractiveDiagram } from './InteractiveDiagram';
import { OakAndSteelShowcaseFrame } from './OakAndSteelShowcaseFrame';
import { ProductionStackPipeline } from './ProductionStackPipeline';
import {
  ImageWithFallback,
  PromptComparisonCard,
  TroubleshootingQACard,
} from './ReusableBlocks';

interface HomepageViewProps {
  course: PublicCourseData;
  user: UserProfile | null;
  onStartLearning: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenCheckout: () => void;
}

export const HomepageView: React.FC<HomepageViewProps> = ({
  course,
  user,
  onStartLearning,
  onOpenLesson,
  onOpenCheckout,
}) => {
  const [previewTab, setPreviewTab] = useState<'diagram' | 'prompt' | 'qa'>('diagram');
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [expandedModuleId, setExpandedModuleId] = useState<string>(course.modules[0]?.id ?? '');
  const [openFaqId, setOpenFaqId] = useState<string>(course.faqs[0]?.id ?? '');

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const baseFee = course.pricing.introductoryOfferActive
    ? course.pricing.introductoryPriceNgn
    : course.pricing.standardPriceNgn;
  const hasDiscount =
    course.pricing.introductoryOfferActive && course.pricing.standardPriceNgn > baseFee;

  // Showcase real preview specimens pulled directly from the curriculum philosophy
  const sampleComparison = {
    title: 'Directing Google AI Studio to Build a Client Landing Page',
    weakPrompt: 'Build me a modern nice restaurant website with booking and menu.',
    weakOutcome:
      'Generic purple-blue gradients, fake placeholder copy, broken mobile nav, and a booking button that does nothing when clicked.',
    strongPrompt:
      'Build a single-page restaurant site for an open-flame Lagos bistro. Use a warm charcoal (#0E1116) backdrop with gold (#D9AE5F) accents. Include: (1) full-bleed food hero with 1 Reserve CTA, (2) tabbed menu with Naira prices, (3) interactive reservation form saving to POST /api/reservations with inline validation.',
    strongOutcome:
      'Editorial layout that looks agency-designed, real Naira pricing, responsive 375px mobile navigation, and working server-backed reservation flow.',
    whyItWorks:
      'AI thrives on constraints. Naming the palette, exact sections, real currency, and backend endpoint eliminates 90% of generic AI clichés on the first pass.',
  };

  const sampleQA = {
    id: 'home-preview-qa',
    question: 'Why does my Paystack checkout work in my browser test, but unlock access even when payment fails?',
    context:
      'A student asked AI to integrate Paystack in React. The AI added an onSuccess callback in frontend JavaScript that set hasPremiumAccess = true directly.',
    errorSnippet: '// VULNERABLE CLIENT CODE\nonSuccess: () => { setHasPremiumAccess(true); } // Anyone can bypass this in DevTools!',
    votes: 148,
    tags: ['paystack', 'security', 'express', 'supabase'],
    askerRole: 'First-time Web Builder',
    acceptedAnswer:
      'Never trust the browser to confirm a payment. The browser should only send the Paystack transaction reference to your Express server, which secretly calls Paystack with PAYSTACK_SECRET_KEY and updates Supabase only after Paystack confirms status === "success" and the exact Naira amount.',
    fixSteps: [
      'Move PAYSTACK_SECRET_KEY into server .env (never prefix with VITE_).',
      'Create POST /api/payments/verify on your server to verify reference, currency (NGN), and discounted coupon total.',
      'Only after the server confirms payment, update has_premium_access in Supabase and return the updated user profile.',
    ],
  };

  const activeProject = course.projects[activeProjectIdx] || course.projects[0];
  const activeProjectImage =
    activeProject?.imageUrl || '/src/assets/images/backdrop_portfolio_cinema_1798074833063.jpg';

  return (
    <div className="bg-[#07090D] text-slate-100">
      {/* 1. FULL-BLEED ARCHITECTURAL STUDIO HERO — VISIBLE BACKDROP + BALANCED SCRIM */}
      <section className="hero-stage relative min-h-[86vh] flex flex-col justify-between overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/src/assets/images/hero_studio_daylight_1798103568860.jpg"
            alt="Isaac Ameh Masterclass modern sunlit architectural workspace studio"
            className="hero-photo w-full h-full object-cover animate-cinema-drift"
          />
          <div className="hero-scrim-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-16 text-center flex-1 flex flex-col items-center justify-center animate-fade-rise">
          <p className="hero-eyebrow font-mono text-xs uppercase tracking-[0.28em] text-[#E8C276]">
            Isaac Ameh Masterclass · Zero Coding Required
          </p>

          <div className="w-14 h-px bg-[#D9AE5F]/80 my-6" />

          <h1 className="hero-title font-display font-semibold tracking-tight text-white leading-[1.05] text-[clamp(2.45rem,5.2vw,4.55rem)] max-w-4xl">
            Build Professional, Client-Ready Websites With AI.
          </h1>

          <p className="hero-subtitle mt-6 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Learn the real architecture behind modern websites—how browsers, Supabase, Clerk, and Paystack work—then direct ChatGPT, Claude, Google Stitch, and Google AI Studio to ship projects clients proudly pay for.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={onStartLearning}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm sm:text-base px-7 py-3.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-black/30 whitespace-nowrap shrink-0"
            >
              {user ? 'Enter Masterclass Studio' : 'Create Free Account & Enter'}
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#syllabus"
              className="hero-secondary-link inline-flex items-center gap-2 text-sm font-medium text-slate-100 hover:text-[#E8C276] underline underline-offset-8 decoration-white/35 hover:decoration-[#D9AE5F] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Full Syllabus
            </a>
          </div>

          {!user && (
            <p className="hero-caption mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
              Free student sign-in unlocks Module 0 &amp; Module 1 · Full lifetime access available anytime
            </p>
          )}
        </div>

        {/* Bottom Architectural Metrics Strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#0A0D14]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {[
              { value: `${course.modules.length} Modules · ${totalLessons} Lessons`, label: 'Structured Curriculum' },
              { value: '4 Guided Builds + Portfolio', label: '6-Stage Hands-On Playbooks' },
              { value: '100% Tool-Matched Videos', label: 'Zero Repeats · Live Verified' },
              {
                value: `₦${baseFee.toLocaleString('en-NG')}`,
                strikethrough: hasDiscount
                  ? `₦${course.pricing.standardPriceNgn.toLocaleString('en-NG')}`
                  : undefined,
                label: 'One-Time Lifetime Access',
              },
            ].map((stat, idx) => (
              <div key={stat.label} className={idx > 0 ? 'pt-3 lg:pt-0 lg:pl-6' : ''}>
                <p className="font-display text-lg sm:text-xl font-semibold tabular-nums text-white flex items-baseline gap-2 flex-wrap">
                  {stat.strikethrough && (
                    <span className="font-mono text-sm font-normal text-slate-400 line-through decoration-slate-400/80">
                      {stat.strikethrough}
                    </span>
                  )}
                  <span>{stat.value}</span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL MANIFESTO — UNDERSTANDING THE ITTY-GRITTY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
            Course Philosophy · Teach Understanding First
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3 tracking-tight leading-tight">
            Understanding the Itty-Gritty of Website Development with AI
          </h2>
          <p className="text-base text-slate-300 mt-4 leading-relaxed">
            This is not a syntax-memorisation coding bootcamp—and it is not a shallow &ldquo;type one magic prompt&rdquo; hype course. Every module explains what a concept is, why it matters, how AI builds it, what breaks, and how you inspect the output like a director.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              num: '01',
              title: 'Think Like an Architect, Direct Like a Lead',
              body: 'When you understand domains, frontend vs. backend, databases, and APIs in plain English, your prompts become crystal clear—and AI stops giving you broken generic templates.',
            },
            {
              num: '02',
              title: 'Real-World Speed Without Amateur Shortcuts',
              body: 'Ideal for rapid prototypes, MVPs, portfolios, landing pages, small business websites, and urgent client timelines where quality and speed both matter.',
            },
            {
              num: '03',
              title: 'Know Where AI Ends & Engineering Begins',
              body: 'You learn how to audit secrets, test mobile responsiveness, verify Paystack on the server, and recognise high-risk systems that require an experienced software engineer.',
            },
          ].map((pillar) => (
            <div key={pillar.num} className="border-t border-white/15 pt-6 space-y-3">
              <span className="font-mono text-xs tracking-widest text-[#E8C276]">{pillar.num}</span>
              <h3 className="font-display text-xl font-semibold text-white leading-snug">{pillar.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>

        {/* Candid Engineering Reality Callout */}
        <div className="mt-12 rounded-2xl border border-[#D9AE5F]/25 bg-[#0D1119] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4">
          <AlertTriangle className="w-5 h-5 text-[#E8C276] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-display text-base font-semibold text-white">
              Honest Standard: AI-Generated Websites Are Not Automatically Production-Safe
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              We teach realistic, responsible craft. Financial exchanges, medical records, and high-compliance enterprise systems always require review from seasoned software engineers. This masterclass teaches you how to build dependable sites AND where to draw the engineering safety line.
            </p>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE MASTERCLASS PREVIEW THEATER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
              Inside Every Lesson · No Dry Wall of Text
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-2.5 tracking-tight">
              Interactive labs, prompt teardowns &amp; real troubleshooting Q&amp;As
            </h2>
          </div>

          <div className="inline-flex flex-wrap rounded-xl border border-white/10 bg-[#0D1119] p-1">
            {(
              [
                { key: 'diagram', label: 'Architecture Lab' },
                { key: 'prompt', label: 'Before vs. After Prompt' },
                { key: 'qa', label: 'Troubleshooting Q&A' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPreviewTab(tab.key)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  previewTab === tab.key
                    ? 'bg-[#D9AE5F] text-[#07090D]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="animate-fade-rise">
          {previewTab === 'diagram' && <InteractiveDiagram type="browser-server" />}
          {previewTab === 'prompt' && <PromptComparisonCard comparison={sampleComparison} />}
          {previewTab === 'qa' && <TroubleshootingQACard qa={sampleQA} />}
        </div>
      </section>

      {/* 4. 4-STAGE CONNECTED PRODUCTION STACK PIPELINE */}
      <ProductionStackPipeline />

      {/* 5. WIDESCREEN CINEMA PROJECT SHOWCASE (5 REAL CLIENT BUILDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
              Inside Learn · Module 8 Guided Builds &amp; Module 9 Capstone Assignment
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-2 tracking-tight">
              Four 6-stage client builds plus your Personal Portfolio Assignment
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson('les-8-1')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#E8C276] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            Enter Module 8 Workshops
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {activeProject && (
          <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#0D1119]">
            {activeProject.id === 'proj-1-salon' ? (
              <OakAndSteelShowcaseFrame
                project={activeProject}
                onOpenWorkshop={() => onOpenLesson(activeProject.lessonId || 'les-8-1')}
              />
            ) : (
              <div className="keep-photo-dark relative h-[380px] sm:h-[440px] w-full overflow-hidden">
                <ImageWithFallback
                  key={activeProject.id}
                  src={activeProjectImage}
                  alt={activeProject.title}
                  className="w-full h-full object-cover animate-fade-rise"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/65 to-[#07090D]/20" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="max-w-2xl space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8C276]">
                      {activeProject.order === 5
                        ? 'Module 9 · Student Capstone Practice Assignment'
                        : `Module 8 · Guided Build 0${activeProject.order} · ${activeProject.level}`}
                    </p>
                    <h3 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {activeProject.brief}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(activeProject.lessonId || 'les-8-1')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs sm:text-sm px-5 py-3 cursor-pointer transition-colors"
                    >
                      {activeProject.order === 5 ? 'Open Portfolio Assignment' : 'Open 6-Stage Build Workshop'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Horizontal Filmstrip Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#0A0D14]">
              {course.projects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProjectIdx(idx)}
                  className={`p-4 text-left transition-colors cursor-pointer ${
                    idx === activeProjectIdx
                      ? 'bg-[#D9AE5F]/15 text-white'
                      : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#E8C276]">
                    0{proj.order} · {proj.level}
                  </p>
                  <p className="font-display text-xs sm:text-sm font-semibold mt-1 line-clamp-1">
                    {proj.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 6. EXPANDABLE SYLLABUS OVERVIEW (SIGN-IN REQUIRED TO OPEN LESSONS) */}
      <section id="syllabus" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
              Complete Curriculum · Course Registration Required To Study
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-2 tracking-tight">
              From zero technical vocabulary to live client deployments
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400 tabular-nums">
            {course.modules.length} Modules · {totalLessons} Lessons
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {course.modules.map((mod) => {
            const isOpen = expandedModuleId === mod.id;
            const freeCount = mod.lessons.filter((l) => l.isFree).length;
            return (
              <div key={mod.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setExpandedModuleId(isOpen ? '' : mod.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8C276]">
                      {mod.code} · {mod.lessons.length} Lessons
                      {freeCount > 0 ? ` · ${freeCount} Free After Sign-In` : ' · Premium Masterclass'}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white mt-1 group-hover:text-[#E8C276] transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">{mod.subtitle}</p>
                  </div>
                  <span className="w-9 h-9 rounded-lg border border-white/10 bg-[#0D1119] flex items-center justify-center text-slate-300 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-6 pl-0 sm:pl-4 space-y-2.5 animate-fade-rise">
                    <p className="text-sm text-slate-300 leading-relaxed max-w-3xl mb-4">{mod.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {mod.lessons.map((lesson) => (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => onOpenLesson(lesson.id)}
                          className="rounded-xl border border-white/10 bg-[#0D1119] hover:border-[#D9AE5F]/50 px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white group-hover:text-[#E8C276] truncate">
                              {lesson.title}
                            </p>
                            <p className="font-mono text-[11px] text-slate-400 mt-0.5 tabular-nums">
                              {lesson.durationMinutes} min ·{' '}
                              {!user
                                ? 'Sign in required'
                                : lesson.locked
                                  ? 'Premium'
                                  : lesson.isFree
                                    ? 'Free lesson'
                                    : 'Unlocked'}
                            </p>
                          </div>
                          {!user || lesson.locked ? (
                            <Lock className="w-4 h-4 text-slate-500 group-hover:text-[#E8C276] shrink-0" />
                          ) : (
                            <ArrowRight className="w-4 h-4 text-[#D9AE5F] shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6B. FREE VS. PRO 2-COLUMN COMPARISON */}
      <section
        aria-labelledby="access-comparison-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-white/10"
      >
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
            Transparent Access Comparison
          </p>
          <h2
            id="access-comparison-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-white mt-2.5 tracking-tight leading-tight"
          >
            Start Free. Upgrade When You&apos;re Ready to Ship Client Projects.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Explore the foundation lessons and interactive labs with zero payment details required.
            Move up to the complete curriculum only when you want every guided client build,
            production security template, and certificate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Card 1: Free Starter Access */}
          <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-7 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="pb-6 border-b border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  NO CARD REQUIRED
                </p>
                <h3 className="font-display text-2xl font-semibold text-white mt-2 tracking-tight">
                  Free Starter Access
                </h3>
                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-semibold tabular-nums text-white">
                    ₦0
                  </span>
                  <span className="font-mono text-xs text-slate-400">— Free Forever</span>
                </div>
              </div>

              <ul className="space-y-3.5 text-sm text-slate-300 leading-relaxed">
                {[
                  'Full access to Introduction & Module 1 foundations (3 free lessons)',
                  'Interactive Architecture Lab & Prompt Teardowns',
                  'Verified official documentation embedded inside foundation lessons',
                  'Community troubleshooting Q&As',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onStartLearning}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.03] hover:border-[#D9AE5F]/60 hover:text-[#E8C276] text-white font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Start Free Lessons</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Card 2: Full Masterclass Pro Upgrade */}
          <div className="rounded-2xl border border-[#D9AE5F]/50 pipeline-card-active bg-[#0D1119] p-7 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="pb-6 border-b border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8C276]">
                  ONE-TIME UPGRADE • LIFETIME ACCESS
                </p>
                <h3 className="font-display text-2xl font-semibold text-white mt-2 tracking-tight">
                  Full Masterclass Pro Upgrade
                </h3>
                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  {hasDiscount && (
                    <span className="font-mono text-lg sm:text-xl tabular-nums text-slate-500 line-through decoration-2">
                      ₦{course.pricing.standardPriceNgn.toLocaleString('en-NG')}
                    </span>
                  )}
                  <span className="font-display text-4xl font-semibold tabular-nums text-white">
                    ₦{baseFee.toLocaleString('en-NG')}
                  </span>
                  <span className="font-mono text-xs text-[#E8C276]">
                    — Pay once, keep forever
                  </span>
                </div>
              </div>

              <ul className="space-y-3.5 text-sm text-slate-200 leading-relaxed">
                {[
                  'Everything in Free Starter Access',
                  `All ${course.modules.length} modules (${totalLessons} full lessons) with lifetime updates`,
                  'Step-by-step Guided Builds (Barbing Salon, Restaurant, School Admissions, Client Portal)',
                  'Paystack server-side verification & Supabase RLS security templates',
                  'Capstone deployment review and verifiable Certificate of Completion',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#D9AE5F] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              {user?.hasPremiumAccess ? (
                <button
                  type="button"
                  onClick={onStartLearning}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Continue Full Masterclass</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Unlock Full Masterclass</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CANDID FAQ SECTION (TWO-COLUMN EDITORIAL SPLIT) */}
      <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
              Honest Answers · FAQ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Are AI-built websites actually good enough for paying clients?
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Straightforward answers about quality, speed, client value, Supabase &amp; Clerk setup, and lifetime enrolment.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {course.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8C276]">
                        {faq.category}
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white mt-1 group-hover:text-[#E8C276] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                    <span className="text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-slate-300 leading-relaxed max-w-2xl animate-fade-rise">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. EDITORIAL ENROLMENT & COUPON FINALE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D9AE5F]">
          Transparent Lifetime Enrolment
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mt-3 tracking-tight">
          One payment. Lifetime mastery.
        </h2>
        <p className="text-base text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed">
          Start free right after signing in to explore Module 0 &amp; Module 1. Upgrade anytime to unlock all 9 modules, 4 deep 6-stage client builds, your Capstone Portfolio Assignment, and lifetime curriculum updates.
        </p>

        <div className="mt-10 rounded-2xl border border-[#D9AE5F]/30 bg-[#0D1119] p-8 sm:p-10 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-7 border-b border-white/10">
            <div className="text-center sm:text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
                {hasDiscount ? 'Limited-Time Masterclass Fee' : 'Standard Masterclass Fee'}
              </p>
              <div className="mt-1 flex items-baseline justify-center sm:justify-start gap-3 flex-wrap">
                {hasDiscount && (
                  <span className="font-mono text-xl sm:text-2xl tabular-nums text-slate-500 line-through decoration-2">
                    ₦{course.pricing.standardPriceNgn.toLocaleString('en-NG')}
                  </span>
                )}
                <p className="font-display text-4xl sm:text-5xl font-semibold tabular-nums text-white">
                  ₦{baseFee.toLocaleString('en-NG')}
                </p>
              </div>
            </div>
            <div className="text-center sm:text-right space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E8C276]">
                <Tag className="w-3.5 h-3.5" />
                One-Time Lifetime Access
              </p>
              <p className="text-xs text-slate-400 max-w-[240px]">
                No monthly subscriptions. Verified securely via Paystack, with optional promo code support at checkout.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            {user?.hasPremiumAccess ? (
              <button
                type="button"
                onClick={onStartLearning}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-7 py-3.5 cursor-pointer"
              >
                Continue Your Lessons
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-7 py-3.5 cursor-pointer"
                >
                  Enrol for Full Access
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onStartLearning}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] hover:border-white/30 text-white font-medium text-sm px-6 py-3.5 cursor-pointer"
                >
                  {user ? 'Open Free Lessons' : 'Create Free Student Account'}
                </button>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
