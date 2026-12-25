import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CornerDownRight,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import type { ToolLogoKey } from '../types/course';
import { TOOL_BRAND_HOVER, ToolLogo } from './ToolLogos';

interface PipelineTool {
  key: ToolLogoKey;
  name: string;
  role: string;
  buildExample: string;
  inputLabel: string;
  outputLabel: string;
  handoffNote: string;
}

interface PipelineStage {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  summary: string;
  tools: PipelineTool[];
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'strategy-architecture',
    number: '01',
    shortLabel: 'Strategy',
    title: 'Strategy & Architecture',
    summary: 'Scope requirements, security edge cases, and copy before generating a single screen.',
    tools: [
      {
        key: 'chatgpt',
        name: 'ChatGPT',
        role: 'Client discovery & specs',
        buildExample:
          'Turns raw client notes into a structured sitemap, user-flow spec, and API checklist.',
        inputLabel: 'Raw client brief for a Lagos bistro or service business',
        outputLabel: 'Structured page sitemap, data fields & Express route checklist',
        handoffNote: 'Hands specification to Claude for architecture review',
      },
      {
        key: 'claude',
        name: 'Claude',
        role: 'Architecture review & copywriting',
        buildExample:
          'Audits security edge cases and drafts conversion-focused landing copy without hype.',
        inputLabel: 'Draft feature spec & raw business positioning notes',
        outputLabel: 'Hardened architecture rules & client-ready headline copy',
        handoffNote: 'Passes reviewed rules & copy to Gemini',
      },
      {
        key: 'gemini',
        name: 'Gemini',
        role: 'Multi-page planning & checks',
        buildExample:
          'Cross-checks multi-page routes, mobile breakpoints, and component consistency.',
        inputLabel: 'Full page inventory & interactive booking form requirements',
        outputLabel: 'Verified navigation map, mobile checks & QA checklist',
        handoffNote: 'Feeds blueprint into Stage 02 · Google Stitch',
      },
    ],
  },
  {
    id: 'ui-fullstack-generation',
    number: '02',
    shortLabel: 'UI & Build',
    title: 'UI & Full-Stack Generation',
    summary: 'Establish visual hierarchy first, then direct iterative full-stack builds.',
    tools: [
      {
        key: 'stitch',
        name: 'Google Stitch',
        role: 'Editorial UI hierarchy',
        buildExample:
          'Shapes the hero typography, spacing rhythm, and page sections before writing code.',
        inputLabel: 'Approved sitemap, brand palette & section copy',
        outputLabel: 'High-fidelity desktop & mobile UI hierarchy blueprint',
        handoffNote: 'Hands visual direction to Google AI Studio',
      },
      {
        key: 'aistudio',
        name: 'Google AI Studio',
        role: 'Full-stack iterative generation',
        buildExample:
          'Builds the responsive React frontend and Express API routes from structured prompts.',
        inputLabel: 'Visual hierarchy constraints & exact API endpoint spec',
        outputLabel: 'Working React UI & Express backend with inline validation',
        handoffNote: 'Connects API routes into Stage 03 · Supabase',
      },
    ],
  },
  {
    id: 'data-auth-safety',
    number: '03',
    shortLabel: 'Data & Auth',
    title: 'Data, Auth & Safety',
    summary: 'Wire persistent databases, protected accounts, and safe code checkpoints.',
    tools: [
      {
        key: 'supabase',
        name: 'Supabase',
        role: 'PostgreSQL tables & RLS',
        buildExample:
          'Stores client bookings and invoices in PostgreSQL with owner-scoped RLS policies.',
        inputLabel: 'Validated reservation or invoice payload from Express API',
        outputLabel: 'Persisted PostgreSQL row protected by user-scoped RLS',
        handoffNote: 'Pairs owner records with Clerk authentication',
      },
      {
        key: 'clerk',
        name: 'Clerk',
        role: 'Sign-in & protected sessions',
        buildExample:
          'Protects student dashboards and client workspaces with server-verified session middleware.',
        inputLabel: 'Member sign-in request & verified session token',
        outputLabel: 'Authenticated user identity & role passed to Express routes',
        handoffNote: 'Checkpoints verified auth into GitHub',
      },
      {
        key: 'github',
        name: 'GitHub',
        role: 'Checkpoints & rollbacks',
        buildExample:
          'Commits every verified build milestone so you can roll back broken AI edits in one click.',
        inputLabel: 'Tested frontend, Express routes & schema changes at milestone',
        outputLabel: 'Clean versioned commit history & instant rollback safety net',
        handoffNote: 'Ships verified release into Stage 04 · Paystack',
      },
    ],
  },
  {
    id: 'revenue-delivery',
    number: '04',
    shortLabel: 'Payments',
    title: 'Revenue & Delivery',
    summary: 'Accept verified Naira payments and automate branded client notifications.',
    tools: [
      {
        key: 'paystack',
        name: 'Paystack',
        role: 'Naira checkout & server verification',
        buildExample:
          'Verifies Naira payment reference on the server before unlocking access.',
        inputLabel: 'Frontend sends transaction reference after NGN checkout',
        outputLabel: 'Express server verifies NGN amount & unlocks Supabase access',
        handoffNote: 'Triggers automated client receipt via Resend',
      },
      {
        key: 'resend',
        name: 'Resend',
        role: 'Transactional receipts & alerts',
        buildExample:
          'Sends instant booking confirmations and Naira payment receipts from your Express API.',
        inputLabel: 'Confirmed payment or booking event from Express backend',
        outputLabel: 'Branded HTML receipt delivered to client & owner inbox',
        handoffNote: 'Complete client-ready web product delivered',
      },
    ],
  },
];

const FLAT_PIPELINE_TOOLS = PIPELINE_STAGES.flatMap((stage, stageIndex) =>
  stage.tools.map((tool) => ({
    ...tool,
    stageIndex,
    stageNumber: stage.number,
    stageTitle: stage.title,
  })),
);

const INITIAL_STAGE_TOOLS: Record<string, ToolLogoKey> = Object.fromEntries(
  PIPELINE_STAGES.map((stage) => [stage.id, stage.tools[0].key]),
);

export const ProductionStackPipeline: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [selectedToolByStage, setSelectedToolByStage] =
    useState<Record<string, ToolLogoKey>>(INITIAL_STAGE_TOOLS);

  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const mobileTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollLockUntilRef = useRef<number>(0);

  // Track which stage beat sits closest to the viewport focus zone (scrolling down OR back up)
  useEffect(() => {
    let rafId = 0;

    const updateActiveStageFromScroll = () => {
      rafId = 0;
      if (Date.now() < scrollLockUntilRef.current) return;

      const isMobileOrTablet = window.innerWidth < 1024;
      const viewportFocusY = window.innerHeight * (isMobileOrTablet ? 0.34 : 0.44);
      let bestIdx = -1;
      let bestDistance = Number.POSITIVE_INFINITY;

      stageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const dist =
          viewportFocusY < rect.top
            ? rect.top - viewportFocusY
            : viewportFocusY > rect.bottom
              ? viewportFocusY - rect.bottom
              : Math.abs(rect.top + rect.height * 0.42 - viewportFocusY) * 0.25;

        if (dist < bestDistance) {
          bestDistance = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== -1) {
        setActiveStageIdx((prev) => (prev === bestIdx ? prev : bestIdx));
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveStageFromScroll);
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Auto-center the active stage tab horizontally inside the sticky mobile bar without hijacking vertical scroll
  useEffect(() => {
    const barEl = mobileBarRef.current;
    const tabEl = mobileTabRefs.current[activeStageIdx];
    if (!barEl || !tabEl || barEl.offsetParent === null) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetLeft = tabEl.offsetLeft - (barEl.clientWidth - tabEl.clientWidth) / 2;
    barEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeStageIdx]);

  const currentStage = PIPELINE_STAGES[activeStageIdx] ?? PIPELINE_STAGES[0];
  const currentToolKey = selectedToolByStage[currentStage.id] ?? currentStage.tools[0].key;
  const activeToolIndex = Math.max(
    0,
    FLAT_PIPELINE_TOOLS.findIndex((item) => item.key === currentToolKey),
  );
  const activeTool = FLAT_PIPELINE_TOOLS[activeToolIndex] ?? FLAT_PIPELINE_TOOLS[0];

  const jumpToStage = (stageIdx: number, toolKey?: ToolLogoKey) => {
    const stage = PIPELINE_STAGES[stageIdx];
    if (!stage) return;

    setActiveStageIdx(stageIdx);
    if (toolKey) {
      setSelectedToolByStage((prev) => ({ ...prev, [stage.id]: toolKey }));
    }

    const targetEl = stageRefs.current[stageIdx];
    if (targetEl) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobileOrTablet = typeof window !== 'undefined' && window.innerWidth < 1024;
      scrollLockUntilRef.current = Date.now() + (prefersReducedMotion ? 100 : 750);

      if (isMobileOrTablet) {
        // Account for sticky site header (64px) + sticky mobile stage bar (48px) + breathing room (18px)
        const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 130;
        window.scrollTo({
          top: Math.max(0, offsetTop),
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      } else {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }
  };

  const selectToolInStage = (stageIdx: number, stageId: string, toolKey: ToolLogoKey) => {
    setActiveStageIdx(stageIdx);
    setSelectedToolByStage((prev) =>
      prev[stageId] === toolKey ? prev : { ...prev, [stageId]: toolKey },
    );
  };

  const stepTool = (delta: number) => {
    const nextIndex =
      (activeToolIndex + delta + FLAT_PIPELINE_TOOLS.length) % FLAT_PIPELINE_TOOLS.length;
    const nextTool = FLAT_PIPELINE_TOOLS[nextIndex];
    const targetStage = PIPELINE_STAGES[nextTool.stageIndex];
    if (!targetStage) return;

    if (nextTool.stageIndex !== activeStageIdx) {
      jumpToStage(nextTool.stageIndex, nextTool.key);
    } else {
      selectToolInStage(nextTool.stageIndex, targetStage.id, nextTool.key);
    }
  };

  return (
    <section
      aria-label="The Production Stack You Master"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 border-b border-white/10"
    >
      {/* Mobile & Tablet Intro Header (Single-Column Top Block, Hidden on Desktop) */}
      <div className="lg:hidden space-y-3 mb-5">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D9AE5F]">
          The Production Stack You Master
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
          Ten tools connected in one 4-stage shipping pipeline.
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Tap any stage in the bar below to jump straight there, or tap a tool chip inside any stage
          to see its real-world Input → Output handoff.
        </p>
      </div>

      {/* Mobile & Tablet Sticky Horizontal 4-Stage Progress Bar (Compact 48px bar, 44px touch targets) */}
      <div className="lg:hidden sticky top-16 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-0.5 mb-7 border-y pipeline-mobile-bar backdrop-blur-xl">
        <div
          ref={mobileBarRef}
          role="tablist"
          aria-label="Production workflow stages"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const isActive = idx === activeStageIdx;
            const isPassed = idx < activeStageIdx;

            return (
              <button
                key={stage.id}
                ref={(el) => {
                  mobileTabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => jumpToStage(idx)}
                className={`h-11 px-3.5 rounded-lg border inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AE5F] ${
                  isActive
                    ? 'pipeline-mobile-tab-active'
                    : isPassed
                      ? 'pipeline-mobile-tab-passed'
                      : 'pipeline-mobile-tab-idle'
                }`}
              >
                <span className="font-mono text-[11px] font-semibold tabular-nums">
                  {stage.number}
                </span>
                <span>{stage.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Screen Scrollytelling Container (Desktop 5/7 Sticky Split, Mobile Single Column) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* DESKTOP LEFT COLUMN: Pinned Pipeline Map + Live Input → Output Handoff Spotlight */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20 space-y-5">
          <div className="space-y-2.5">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D9AE5F]">
              The Production Stack You Master
            </p>
            <h2
              id="production-stack-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight"
            >
              Ten tools connected in one 4-stage shipping pipeline.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Scroll through the four stages—or click any stage below to jump straight there—and
              inspect how each tool hands off work to the next.
            </p>
          </div>

          {/* Interactive 4-Stage Pipeline Navigator Rail (Click to Jump) */}
          <nav aria-label="Production workflow stages" className="relative pl-1">
            <div
              aria-hidden="true"
              className="absolute left-8 top-6 bottom-6 w-px pipeline-line-idle"
            >
              <div
                className="w-full pipeline-line-active transition-all duration-300 ease-out"
                style={{
                  height: `${(activeStageIdx / (PIPELINE_STAGES.length - 1)) * 100}%`,
                }}
              />
            </div>

            <ol className="space-y-2">
              {PIPELINE_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const isPassed = idx < activeStageIdx;
                const stageSelectedKey = selectedToolByStage[stage.id] ?? stage.tools[0].key;
                const stageSelectedTool =
                  stage.tools.find((t) => t.key === stageSelectedKey) ?? stage.tools[0];

                return (
                  <li key={stage.id} className="relative z-10">
                    <button
                      type="button"
                      onClick={() => jumpToStage(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group w-full flex items-center gap-3.5 rounded-xl px-2.5 py-2.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AE5F] ${
                        isActive ? 'pipeline-nav-active' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-semibold tabular-nums shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'pipeline-node-active'
                            : isPassed
                              ? 'pipeline-node-passed'
                              : 'pipeline-node-idle'
                        }`}
                      >
                        {stage.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-sm font-semibold truncate transition-colors duration-200 ${
                              isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                            }`}
                          >
                            {stage.title}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                            {stage.tools.length} tools
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {isActive
                            ? `Inspecting: ${stageSelectedTool.name}`
                            : stage.tools.map((t) => t.name).join(' · ')}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Desktop Pinned Live Spotlight: Build Example + Input → Output Handoff */}
          <div className="rounded-2xl border pipeline-card-active bg-[#0D1119] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl border pipeline-icon-active bg-[#141A26] flex items-center justify-center shrink-0 text-white">
                  <ToolLogo logoKey={activeTool.key} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#E8C276] tabular-nums">
                    Stage {activeTool.stageNumber} · {activeTool.name}
                  </p>
                  <p className="text-xs text-slate-400 truncate">{activeTool.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="font-mono text-[11px] text-slate-400 tabular-nums mr-1">
                  {String(activeToolIndex + 1).padStart(2, '0')}/{FLAT_PIPELINE_TOOLS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepTool(-1)}
                  aria-label="Previous tool in workflow"
                  className="w-8 h-8 rounded-lg border border-white/15 bg-[#141A26] hover:border-[#D9AE5F]/50 text-slate-200 hover:text-[#E8C276] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepTool(1)}
                  aria-label="Next tool in workflow"
                  className="w-8 h-8 rounded-lg border border-white/15 bg-[#141A26] hover:border-[#D9AE5F]/50 text-slate-200 hover:text-[#E8C276] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141A26] p-3.5 space-y-2.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Input
                </p>
                <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
                  {activeTool.inputLabel}
                </p>
              </div>

              <div className="flex items-center gap-2 text-[#D9AE5F]" aria-hidden="true">
                <span className="h-px flex-1 pipeline-line-active" />
                <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                <span className="h-px flex-1 pipeline-line-active" />
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8C276]">
                  Output
                </p>
                <p className="text-xs font-medium text-white mt-0.5 leading-relaxed">
                  {activeTool.outputLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CornerDownRight className="w-3.5 h-3.5 text-[#D9AE5F] shrink-0" />
              <span className="truncate">{activeTool.handoffNote}</span>
            </div>
          </div>

          {/* Quiet Editorial Trust Notes */}
          <div className="pt-1 space-y-2 text-xs font-mono text-slate-400">
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D9AE5F] shrink-0" />
              Verified official docs embedded inside every module
            </p>
            <p className="flex items-center gap-2">
              <PlayCircle className="w-4 h-4 text-[#D9AE5F] shrink-0" />
              100% live-verified YouTube deep-dive references
            </p>
          </div>
        </div>

        {/* RIGHT / MAIN STAGE FLOW COLUMN (Desktop Interactive Cards + Mobile Tap-First Chips & Unified Handoff Card) */}
        <div className="lg:col-span-7 space-y-8 lg:space-y-12">
          {PIPELINE_STAGES.map((stage, stageIdx) => {
            const isStageInFocus = stageIdx === activeStageIdx;
            const isStagePassed = stageIdx < activeStageIdx;
            const stageSelectedKey = selectedToolByStage[stage.id] ?? stage.tools[0].key;
            const stageSelectedTool =
              stage.tools.find((t) => t.key === stageSelectedKey) ?? stage.tools[0];

            return (
              <div
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[stageIdx] = el;
                }}
                className="relative scroll-mt-32 lg:scroll-mt-28"
              >
                {/* Vertical Connector Bridge between Stage Beats */}
                {stageIdx > 0 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-3 -mt-3 lg:-mt-4 mb-5 pl-3 lg:pl-5"
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={`block w-px h-5 lg:h-6 transition-colors duration-200 ${
                          isStageInFocus || isStagePassed
                            ? 'pipeline-line-active'
                            : 'pipeline-line-idle'
                        }`}
                      />
                      <ChevronDown
                        className={`w-3.5 h-3.5 -mt-1 transition-colors duration-200 ${
                          isStageInFocus || isStagePassed ? 'text-[#D9AE5F]' : 'text-slate-500'
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Handoff to Stage {stage.number}
                    </span>
                  </div>
                )}

                {/* Stage Header */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.18em] tabular-nums transition-colors duration-200 ${
                        isStageInFocus ? 'text-[#E8C276]' : 'text-slate-400'
                      }`}
                    >
                      Stage {stage.number} · {stage.tools.length} Tools
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1 tracking-tight">
                      {stage.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
                    {stage.summary}
                  </p>
                </div>

                {/* MOBILE & TABLET VIEW (< 1024px): Large 44px Tap-First Tool Chips + Single Unified Handoff Card */}
                <div className="lg:hidden mt-4 space-y-3.5">
                  {/* Horizontal Tap-First Tool Selector Chips (min-h 44px, zero nested box wrapper) */}
                  <div
                    role="tablist"
                    aria-label={`${stage.title} tools`}
                    className="flex flex-wrap items-center gap-2"
                  >
                    {stage.tools.map((tool) => {
                      const isChipActive = stageSelectedKey === tool.key;
                      return (
                        <button
                          key={tool.key}
                          type="button"
                          role="tab"
                          aria-selected={isChipActive}
                          onClick={() => selectToolInStage(stageIdx, stage.id, tool.key)}
                          className={`min-h-[44px] px-3.5 py-2 rounded-xl border inline-flex items-center gap-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AE5F] ${
                            isChipActive
                              ? 'pipeline-tool-chip-active'
                              : 'pipeline-tool-chip-idle'
                          }`}
                        >
                          <ToolLogo logoKey={tool.key} className="w-4 h-4 shrink-0" />
                          <span>{tool.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Single Unified Stage Spotlight & Input → Output Handoff Card (No double-nested borders) */}
                  <div
                    key={stageSelectedTool.key}
                    className={`rounded-2xl border bg-[#0D1119] p-5 space-y-4 transition-colors duration-200 animate-fade-rise ${
                      isStageInFocus ? 'pipeline-card-active' : 'pipeline-card-stage-selected'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl border pipeline-icon-active bg-[#141A26] flex items-center justify-center shrink-0 text-white">
                        <ToolLogo logoKey={stageSelectedTool.key} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-display text-base font-semibold text-white leading-snug">
                          {stageSelectedTool.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">{stageSelectedTool.role}</p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-200 leading-relaxed">
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#D9AE5F] mr-2">
                        What you build:
                      </span>
                      {stageSelectedTool.buildExample}
                    </p>

                    {/* Hairline-Separated Input → Output Handoff inside the same unified card */}
                    <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 sm:items-center">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                          Input
                        </p>
                        <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                          {stageSelectedTool.inputLabel}
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className="flex items-center gap-2 text-[#D9AE5F] sm:justify-center"
                      >
                        <span className="h-px flex-1 pipeline-line-active sm:hidden" />
                        <ArrowDown className="w-4 h-4 shrink-0 sm:hidden" />
                        <ArrowRight className="w-4 h-4 shrink-0 hidden sm:block" />
                        <span className="h-px flex-1 pipeline-line-active sm:hidden" />
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8C276]">
                          Output
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-white mt-1 leading-relaxed">
                          {stageSelectedTool.outputLabel}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
                      <CornerDownRight className="w-3.5 h-3.5 text-[#D9AE5F] shrink-0" />
                      <span>{stageSelectedTool.handoffNote}</span>
                    </div>
                  </div>
                </div>

                {/* DESKTOP VIEW (>= 1024px): Vertical Spine + Interactive Tool Cards */}
                <div className="hidden lg:block">
                  <div className="relative mt-5 pl-6 space-y-3">
                    <span
                      aria-hidden="true"
                      className={`absolute left-[7px] top-5 bottom-5 w-px transition-colors duration-200 ${
                        isStageInFocus ? 'pipeline-line-active' : 'pipeline-line-idle'
                      }`}
                    />

                    {stage.tools.map((tool) => {
                      const isToolSelectedInStage = stageSelectedKey === tool.key;
                      const isHighlightedCard = isStageInFocus && isToolSelectedInStage;
                      const accent = TOOL_BRAND_HOVER[tool.key];

                      return (
                        <div key={tool.key} className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[17px] top-7 w-4 h-px transition-colors duration-200 ${
                              isHighlightedCard ? 'pipeline-line-active' : 'pipeline-line-idle'
                            }`}
                          />

                          <button
                            type="button"
                            aria-pressed={isToolSelectedInStage}
                            onMouseEnter={() => selectToolInStage(stageIdx, stage.id, tool.key)}
                            onFocus={() => selectToolInStage(stageIdx, stage.id, tool.key)}
                            onClick={() => selectToolInStage(stageIdx, stage.id, tool.key)}
                            className={`group w-full text-left rounded-xl border p-5 transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9AE5F] ${
                              isHighlightedCard
                                ? 'pipeline-card-active bg-[#0D1119]'
                                : isToolSelectedInStage
                                  ? 'pipeline-card-stage-selected bg-[#0D1119]'
                                  : `bg-[#0D1119] border-white/10 hover:-translate-y-0.5 ${accent.borderHover} ${accent.shadowHover}`
                            }`}
                          >
                            <div className="flex items-start gap-3.5">
                              <div
                                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 text-white transition-all duration-200 ${
                                  isHighlightedCard
                                    ? 'pipeline-icon-active bg-[#141A26]'
                                    : `border-white/10 bg-[#141A26] ${accent.iconBgHover}`
                                }`}
                              >
                                <ToolLogo
                                  logoKey={tool.key}
                                  className={`w-5 h-5 transition-transform duration-200 ${
                                    isToolSelectedInStage ? 'scale-110' : 'group-hover:scale-110'
                                  }`}
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                                    <span
                                      className={`font-display text-base font-semibold transition-colors duration-200 ${
                                        isToolSelectedInStage
                                          ? 'text-[#E8C276]'
                                          : 'text-white group-hover:text-[#E8C276]'
                                      }`}
                                    >
                                      {tool.name}
                                    </span>
                                    <span className="text-xs text-slate-400">· {tool.role}</span>
                                  </div>
                                  <ArrowRight
                                    aria-hidden="true"
                                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                                      isToolSelectedInStage
                                        ? 'text-[#D9AE5F] translate-x-0 opacity-100'
                                        : 'text-slate-500 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                                    }`}
                                  />
                                </div>

                                {isToolSelectedInStage && (
                                  <div className="mt-3 pt-3 border-t border-white/10 animate-fade-rise">
                                    <p className="text-sm text-slate-200 leading-relaxed">
                                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9AE5F] mr-2">
                                        What you build:
                                      </span>
                                      {tool.buildExample}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-3 pl-6 flex items-center gap-2 text-xs font-mono text-slate-400">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#D9AE5F] shrink-0" />
                    <span>{stageSelectedTool.handoffNote}</span>
                  </p>
                </div>
              </div>
            );
          })}

          {/* Mobile & Tablet Trust Footer Notes */}
          <div className="lg:hidden pt-4 border-t border-white/10 space-y-2 text-xs font-mono text-slate-400">
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D9AE5F] shrink-0" />
              Verified official docs embedded inside every module
            </p>
            <p className="flex items-center gap-2">
              <PlayCircle className="w-4 h-4 text-[#D9AE5F] shrink-0" />
              100% live-verified YouTube deep-dive references
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
