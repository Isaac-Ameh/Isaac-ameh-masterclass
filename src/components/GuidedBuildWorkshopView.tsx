import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  Palette,
  Save,
  Wrench,
} from 'lucide-react';
import type {
  DesignMoodKey,
  GuidedBuildWorkshop,
  UserProfile,
  WorkshopSubmission,
} from '../types/course';
import { ImageWithFallback } from './ReusableBlocks';

interface GuidedBuildWorkshopViewProps {
  lessonId: string;
  workshop: GuidedBuildWorkshop;
  user: UserProfile;
  onToggleWorkshopStep: (lessonId: string, stepKey: string) => Promise<void>;
  onSaveWorkshopSubmission: (
    lessonId: string,
    payload: Omit<WorkshopSubmission, 'updatedAt'>,
  ) => Promise<void>;
}

const DESIGN_MOODS: {
  key: DesignMoodKey;
  label: string;
  swatches: [string, string, string];
  promptText: string;
  summary: string;
}[] = [
  {
    key: 'dark-luxury',
    label: 'Dark Luxury Obsidian',
    swatches: ['#07090D', '#151A24', '#D9AE5F'],
    promptText:
      'Dark Luxury Obsidian editorial palette (#07090D deep charcoal canvas, #121722 elevated cards, #D9AE5F warm burnished gold focal accents, crisp white display headlines, generous negative space)',
    summary: 'Deep charcoal, warm gold accents, dramatic photography scrims.',
  },
  {
    key: 'warm-editorial',
    label: 'Warm Editorial Cream',
    swatches: ['#FAF7F2', '#EFE8DC', '#9A5B2C'],
    promptText:
      'Warm Editorial Cream hospitality palette (#FAF7F2 alabaster linen canvas, #F1EAE0 warm sand sections, #1D1A16 espresso ink typography, #9A5B2C terracotta-bronze accents, organic sunlit photography)',
    summary: 'Alabaster cream, espresso ink, sunlit bronze warmth.',
  },
  {
    key: 'crisp-minimal',
    label: 'Crisp Modern Minimal',
    swatches: ['#FFFFFF', '#F4F6F9', '#1D4ED8'],
    promptText:
      'Crisp Modern Minimal architectural palette (#FFFFFF pure gallery white canvas, #F4F6F9 cool mist cards, #0F172A deep slate ink, #1D4ED8 cobalt primary accent, disciplined Swiss grid)',
    summary: 'Pure white gallery space, crisp slate type, authoritative blue.',
  },
  {
    key: 'bold-vibrant',
    label: 'Bold Vibrant Brand',
    swatches: ['#0B1312', '#132421', '#10B981'],
    promptText:
      'Bold Vibrant Brand high-contrast palette (#0B1312 rich forest obsidian canvas, #132421 emerald-slate cards, #10B981 vivid emerald primary accent with crisp warm ivory typography)',
    summary: 'Deep forest dark canvas, crisp ivory copy, vivid emerald focal CTA.',
  },
];

function isSafeHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export const GuidedBuildWorkshopView: React.FC<GuidedBuildWorkshopViewProps> = ({
  lessonId,
  workshop,
  user,
  onToggleWorkshopStep,
  onSaveWorkshopSubmission,
}) => {
  const existingSub = user.workshopSubmissions?.[lessonId];
  const completedKeys = user.workshopProgress?.[lessonId] || [];

  const [brandName, setBrandName] = useState(existingSub?.brandName || workshop.defaultBrandName);
  const [location, setLocation] = useState(existingSub?.location || workshop.defaultLocation);
  const [signatureOffer, setSignatureOffer] = useState(
    existingSub?.signatureOffer || workshop.defaultSignatureOffer,
  );
  const [designMood, setDesignMood] = useState<DesignMoodKey>(
    existingSub?.designMood || workshop.defaultDesignMood,
  );
  const [customTaste, setCustomTaste] = useState(existingSub?.customTaste || '');

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [showExpectedOutput, setShowExpectedOutput] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [togglingKey, setTogglingKey] = useState<string | null>(null);

  const [liveUrl, setLiveUrl] = useState(existingSub?.liveUrl || '');
  const [notes, setNotes] = useState(existingSub?.notes || '');
  const [savingSubmission, setSavingSubmission] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Sync state when switching between Module 8 builds or Module 9 Assignment
  useEffect(() => {
    const sub = user.workshopSubmissions?.[lessonId];
    setBrandName(sub?.brandName || workshop.defaultBrandName);
    setLocation(sub?.location || workshop.defaultLocation);
    setSignatureOffer(sub?.signatureOffer || workshop.defaultSignatureOffer);
    setDesignMood(sub?.designMood || workshop.defaultDesignMood);
    setCustomTaste(sub?.customTaste || '');
    setLiveUrl(sub?.liveUrl || '');
    setNotes(sub?.notes || '');
    setActiveStageIdx(0);
    setShowExpectedOutput(false);
    setSubmissionFeedback(null);
  }, [lessonId, workshop, user.workshopSubmissions]);

  const activeMoodObj = useMemo(
    () => DESIGN_MOODS.find((m) => m.key === designMood) || DESIGN_MOODS[0],
    [designMood],
  );

  const interpolate = (template: string) => {
    const customTasteSentence = customTaste.trim()
      ? `Additional user visual taste preference: ${customTaste.trim()}.`
      : 'Keep typography expressive, whitespace generous, and zero cluttered badge pills.';

    return template
      .replaceAll('{{brandName}}', brandName.trim() || workshop.defaultBrandName)
      .replaceAll('{{location}}', location.trim() || workshop.defaultLocation)
      .replaceAll('{{signatureOffer}}', signatureOffer.trim() || workshop.defaultSignatureOffer)
      .replaceAll('{{designMoodText}}', activeMoodObj.promptText)
      .replaceAll('{{customTaste}}', customTasteSentence);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  const handleToggleStep = async (stepKey: string) => {
    setTogglingKey(stepKey);
    try {
      await onToggleWorkshopStep(lessonId, stepKey);
    } finally {
      setTogglingKey(null);
    }
  };

  const handleSaveSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionFeedback(null);
    setSavingSubmission(true);
    try {
      await onSaveWorkshopSubmission(lessonId, {
        liveUrl: liveUrl.trim(),
        notes: notes.trim(),
        brandName: brandName.trim() || workshop.defaultBrandName,
        location: location.trim() || workshop.defaultLocation,
        signatureOffer: signatureOffer.trim() || workshop.defaultSignatureOffer,
        designMood,
        customTaste: customTaste.trim(),
      });
      setSubmissionFeedback({
        type: 'success',
        text: workshop.isStudentAssignment
          ? 'Portfolio Assignment URL and taste preferences saved to your Student Dashboard!'
          : 'Live build URL and customizer settings saved to your Student Dashboard!',
      });
    } catch (err) {
      setSubmissionFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save submission. Check your URL format.',
      });
    } finally {
      setSavingSubmission(false);
    }
  };

  // Compute total steps across all 6 stages + optional rubric
  const stageCheckTotals = workshop.stages.map((st) => {
    const keys = st.actionChecklist.map((_, i) => `s${st.stageNumber}-i${i}`);
    const done = keys.filter((k) => completedKeys.includes(k)).length;
    return { total: keys.length, done };
  });
  const rubricTotal = workshop.assignmentRubric?.length ?? 0;
  const rubricDone = (workshop.assignmentRubric || []).filter((_, i) =>
    completedKeys.includes(`rubric-${i}`),
  ).length;

  const totalSteps =
    stageCheckTotals.reduce((acc, s) => acc + s.total, 0) + rubricTotal;
  const completedSteps =
    stageCheckTotals.reduce((acc, s) => acc + s.done, 0) + rubricDone;
  const progressPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  const activeStage = workshop.stages[activeStageIdx] || workshop.stages[0];
  const interpolatedMainPrompt = interpolate(activeStage.promptTemplate);

  return (
    <div className="space-y-8">
      {/* 1. WIDESCREEN WORKSHOP HERO & OVERALL PROGRESS */}
      <section className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
        <div className="keep-photo-dark relative h-56 sm:h-64 w-full overflow-hidden">
          <ImageWithFallback
            src={workshop.heroImageUrl}
            alt={brandName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1119] via-[#07090D]/70 to-[#07090D]/30" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8C276]">
                {workshop.isStudentAssignment
                  ? 'Module 9 · Student Capstone Practice Assignment'
                  : `Guided Build 0${workshop.buildOrder} · ${workshop.level} · 6-Stage Interactive Playbook`}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {brandName}
              </h2>
            </div>
            <div className="sm:text-right shrink-0">
              <p className="font-mono text-xs tabular-nums text-[#E8C276] font-semibold">
                {completedSteps} / {totalSteps} Actions Completed ({progressPct}%)
              </p>
              <div className="w-44 h-2 rounded-full bg-white/15 overflow-hidden mt-1.5">
                <div
                  className="h-full bg-[#D9AE5F] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 border-t border-white/10">
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-1.5">
            {workshop.isStudentAssignment ? 'Assignment Mission' : 'Client Project Brief'}
          </p>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{workshop.clientBrief}</p>
        </div>
      </section>

      {/* 2. LIVE BRAND & VISUAL TASTE CUSTOMIZER */}
      <section className="rounded-2xl border border-[#D9AE5F]/30 bg-[#0D1119] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8C276] flex items-center gap-2">
              <Palette className="w-3.5 h-3.5" />
              Live Brand &amp; Visual Taste Customizer
            </p>
            <h3 className="font-display text-lg font-semibold text-white mt-1">
              Personalize this build to your client or aesthetic taste
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl">
              Every design concept below is a starting blueprint—you never have to stick to one fixed colour scheme. Change the brand name, city, offer, or visual taste preset below and all 6 stages&apos; prompts update automatically!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
              {workshop.isStudentAssignment ? 'Your Name / Studio Brand' : 'Client Business Name'}
            </label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
              City / Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
              Signature Offer / Highlight
            </label>
            <input
              type="text"
              value={signatureOffer}
              onChange={(e) => setSignatureOffer(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>
        </div>

        {/* 4 Visual Mood Presets */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Choose Visual Aesthetic Mood (Optional — Click Any to Switch)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {DESIGN_MOODS.map((mood) => {
              const selected = mood.key === designMood;
              return (
                <button
                  key={mood.key}
                  type="button"
                  onClick={() => setDesignMood(mood.key)}
                  className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#D9AE5F] bg-[#D9AE5F]/15'
                      : 'border-white/10 bg-[#07090D]/80 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    {mood.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-white">{mood.label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{mood.summary}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
            Custom Design Taste Note (Optional — Your Own Colours, Fonts or Vibe)
          </label>
          <input
            type="text"
            value={customTaste}
            onChange={(e) => setCustomTaste(e.target.value)}
            placeholder="e.g. Use deep burgundy & warm cream with editorial serif headings and warm sunlit photography"
            className="w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
          />
        </div>
      </section>

      {/* 3. 6-STAGE PARTICIPATORY STEPPER */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AE5F]">
              6-Stage Participatory Build Playbook
            </p>
            <h3 className="font-display text-xl font-semibold text-white mt-0.5">
              Follow Stage 1 to Stage 6 step by step alongside your AI tools
            </h3>
          </div>
        </div>

        {/* Horizontal 6-Stage Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {workshop.stages.map((st, idx) => {
            const active = idx === activeStageIdx;
            const stats = stageCheckTotals[idx];
            const stageComplete = stats.total > 0 && stats.done === stats.total;

            return (
              <button
                key={st.stageNumber}
                type="button"
                onClick={() => {
                  setActiveStageIdx(idx);
                  setShowExpectedOutput(false);
                }}
                className={`rounded-xl border p-3 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? 'border-[#D9AE5F] bg-[#D9AE5F]/15 text-white'
                    : stageComplete
                      ? 'border-emerald-400/35 bg-emerald-950/20 text-slate-200 hover:border-emerald-400/60'
                      : 'border-white/10 bg-[#0D1119] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#E8C276]">
                    Stage 0{st.stageNumber}
                  </span>
                  {stageComplete ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <span className="font-mono text-[10px] tabular-nums text-slate-400">
                      {stats.done}/{stats.total}
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold leading-snug line-clamp-2">{st.title}</p>
                <p className="font-mono text-[10px] text-slate-400 truncate">{st.tool}</p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Card */}
        <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 sm:p-7 space-y-7 animate-fade-rise">
          <div className="pb-5 border-b border-white/10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8C276]">
                Stage 0{activeStage.stageNumber} of 0{workshop.stages.length} · Tool: {activeStage.tool}
              </p>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                {stageCheckTotals[activeStageIdx].done} / {stageCheckTotals[activeStageIdx].total} stage checks done
              </span>
            </div>
            <h4 className="font-display text-2xl font-semibold text-white">{activeStage.title}</h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              <strong className="text-white">Goal:</strong> {activeStage.goal}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              <span className="font-mono uppercase text-[#D9AE5F] mr-1.5">Why it matters:</span>
              {activeStage.whyThisStageMatters}
            </p>
          </div>

          {/* Full-Experience Ideation & Design Spec (Stage 1) */}
          {activeStage.designExperienceSpec && (
            <div className="rounded-xl border border-[#D9AE5F]/25 bg-[#080B10] p-5 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#E8C276]">
                <Layers className="w-4 h-4" />
                Full Premium Website Experience Plan (Customizable Blueprint)
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="rounded-lg border border-white/10 bg-[#0D1119] p-3.5 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D9AE5F]">
                    1. Navigation Bar Contents
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activeStage.designExperienceSpec.navbarItems.join(' · ')}
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#0D1119] p-3.5 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D9AE5F]">
                    2. Matching Hero Photography Direction
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activeStage.designExperienceSpec.heroImageryDirection}
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#0D1119] p-3.5 space-y-1.5 md:col-span-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D9AE5F]">
                    3. Homepage &amp; Dedicated Inner Pages
                  </p>
                  <ul className="space-y-1 text-slate-200">
                    {activeStage.designExperienceSpec.dedicatedPages.map((pg) => (
                      <li key={pg} className="flex items-start gap-2">
                        <span className="text-[#D9AE5F]">•</span>
                        <span>{pg}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#0D1119] p-3.5 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D9AE5F]">
                    4. Scroll-Up &amp; Interactive Animations
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activeStage.designExperienceSpec.scrollAnimations}
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#0D1119] p-3.5 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D9AE5F]">
                    5. Grounded Footer Architecture
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activeStage.designExperienceSpec.footerStructure}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#F3D89B] pt-2 border-t border-white/10 leading-relaxed">
                <strong className="font-mono uppercase text-[10px] tracking-wider mr-1.5">
                  Customizable Taste Note:
                </strong>
                {activeStage.designExperienceSpec.customizationNote}
              </p>
            </div>
          )}

          {/* Step-by-Step Practical Actions */}
          <div className="space-y-3">
            <h5 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
              Exact Step-by-Step Instructions
            </h5>
            <ol className="space-y-2.5">
              {activeStage.stepByStepInstructions.map((step, i) => (
                <li
                  key={step}
                  className="rounded-xl border border-white/10 bg-[#080B10] px-4 py-3 text-sm text-slate-200 flex items-start gap-3 leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#E8C276] mt-0.5 shrink-0">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* 5-Step Stitch -> AI Studio Export Playbook (Stage 2) */}
          {activeStage.stitchExportSteps && activeStage.stitchExportSteps.length > 0 && (
            <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/15 p-5 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-300 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Exact 5-Step Export: Google Stitch → Google AI Studio
              </p>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeStage.stitchExportSteps.map((line, i) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-emerald-300 tabular-nums mt-0.5">
                      {i + 1}.
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Personalized Bulky Copyable Prompt */}
          <div className="rounded-xl border border-[#D9AE5F]/35 bg-[#07090D] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 bg-[#0A0D14] flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#E8C276]">
                  Live Personalized Prompt for {activeStage.tool}
                </p>
                <p className="text-[11px] text-slate-400">
                  Auto-filled with &ldquo;{brandName}&rdquo; · {activeMoodObj.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(`main-${activeStage.stageNumber}`, interpolatedMainPrompt)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-3.5 py-2 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === `main-${activeStage.stageNumber}` ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied Prompt!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Customized Prompt
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 sm:p-5 text-xs sm:text-[13px] font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto">
              {interpolatedMainPrompt}
            </pre>
          </div>

          {/* Collapsible Expected AI Output Reference */}
          <div className="rounded-xl border border-white/10 bg-[#080B10] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowExpectedOutput((prev) => !prev)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-200">
                <Eye className="w-4 h-4 text-[#D9AE5F]" />
                Inspect Realistic Expected AI Output (Compare Your Result)
              </span>
              {showExpectedOutput ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>
            {showExpectedOutput && (
              <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-white/10">
                <pre className="text-xs font-mono text-emerald-200/90 whitespace-pre-wrap leading-relaxed">
                  {interpolate(activeStage.expectedAiOutput)}
                </pre>
              </div>
            )}
          </div>

          {/* Iteration & Debugging Follow-Up Prompt Pack (Stage 4) */}
          {activeStage.iterationPrompts && activeStage.iterationPrompts.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                <Wrench className="w-4 h-4" />
                Surgical Follow-Up Iteration &amp; Debugging Prompts
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {activeStage.iterationPrompts.map((item, idx) => {
                  const text = interpolate(item.prompt);
                  const id = `iter-${activeStage.stageNumber}-${idx}`;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-[#080B10] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-white">{item.title}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{item.scenario}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(id, text)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9AE5F]/40 bg-[#D9AE5F]/10 hover:bg-[#D9AE5F]/20 text-[#E8C276] text-xs font-semibold px-3 py-1.5 cursor-pointer shrink-0"
                        >
                          {copiedId === id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Follow-Up
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {text}
                      </pre>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Persisted Per-Stage Action Checklist */}
          <div className="rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F]">
                Your Stage 0{activeStage.stageNumber} Action Checklist (Saved Automatically)
              </p>
              <span className="font-mono text-xs tabular-nums text-emerald-300">
                {stageCheckTotals[activeStageIdx].done}/{stageCheckTotals[activeStageIdx].total}
              </span>
            </div>
            <div className="space-y-2">
              {activeStage.actionChecklist.map((item, idx) => {
                const key = `s${activeStage.stageNumber}-i${idx}`;
                const checked = completedKeys.includes(key);
                const busy = togglingKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={busy}
                    onClick={() => void handleToggleStep(key)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-400/35 bg-emerald-950/20 text-emerald-100'
                        : 'border-white/10 bg-[#0D1119] text-slate-200 hover:border-[#D9AE5F]/40'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <span className={checked ? 'line-through opacity-80' : ''}>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Stepper Prev/Next Controls */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeStageIdx === 0}
              onClick={() => {
                setActiveStageIdx((i) => Math.max(0, i - 1));
                setShowExpectedOutput(false);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#07090D] hover:border-white/30 disabled:opacity-40 px-4 py-2.5 text-xs font-medium text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Stage
            </button>

            <button
              type="button"
              disabled={activeStageIdx === workshop.stages.length - 1}
              onClick={() => {
                setActiveStageIdx((i) => Math.min(workshop.stages.length - 1, i + 1));
                setShowExpectedOutput(false);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] disabled:opacity-40 text-[#07090D] px-4 py-2.5 text-xs font-semibold cursor-pointer"
            >
              Next Stage
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 8-POINT PORTFOLIO GRADING RUBRIC (MODULE 9 CAPSTONE ASSIGNMENT) */}
      {workshop.assignmentRubric && workshop.assignmentRubric.length > 0 && (
        <section className="rounded-2xl border border-[#D9AE5F]/35 bg-[#0D1119] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8C276] flex items-center gap-2">
                <Award className="w-4 h-4" />
                Capstone Practice Assignment · 8-Point Portfolio Grading Rubric
              </p>
              <h3 className="font-display text-xl font-semibold text-white mt-1">
                Audit your personal portfolio before sharing with clients
              </h3>
            </div>
            <span className="font-mono text-sm font-semibold tabular-nums text-[#E8C276]">
              {rubricDone} / {rubricTotal} Passed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {workshop.assignmentRubric.map((criterion, idx) => {
              const key = `rubric-${idx}`;
              const checked = completedKeys.includes(key);
              const busy = togglingKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={busy}
                  onClick={() => void handleToggleStep(key)}
                  className={`rounded-xl border p-3.5 text-left text-xs flex items-start gap-3 transition-colors cursor-pointer ${
                    checked
                      ? 'border-emerald-400/40 bg-emerald-950/20 text-emerald-100'
                      : 'border-white/10 bg-[#080B10] text-slate-200 hover:border-[#D9AE5F]/40'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{criterion}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. SAVE LIVE DEPLOYED URL & REFLECTION LOG */}
      <section className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9AE5F] flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {workshop.isStudentAssignment
                ? 'Submit Your Live Portfolio URL'
                : `Log Your Deployed Build 0${workshop.buildOrder} URL`}
            </p>
            <h3 className="font-display text-lg font-semibold text-white mt-1">
              Save your live website link &amp; reflection notes
            </h3>
          </div>

          {existingSub?.liveUrl && isSafeHttpUrl(existingSub.liveUrl) && (
            <a
              href={existingSub.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-950/30 px-3.5 py-2 text-xs font-medium text-emerald-200 hover:text-white"
            >
              Open Saved Live Site
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <form onSubmit={handleSaveSubmission} className="space-y-3.5">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
              Live Deployed Website URL (https://...)
            </label>
            <input
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://my-client-build.vercel.app"
              className="w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
              Build Reflection / What You Customized (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Note the visual style you chose, what worked cleanly in Stitch/AI Studio, and any Supabase or Paystack test you verified..."
              className="w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
            />
          </div>

          {submissionFeedback && (
            <div
              className={`rounded-xl border px-4 py-3 text-xs ${
                submissionFeedback.type === 'success'
                  ? 'border-emerald-400/35 bg-emerald-950/30 text-emerald-200'
                  : 'border-rose-400/35 bg-rose-950/30 text-rose-200'
              }`}
            >
              {submissionFeedback.text}
            </div>
          )}

          <button
            type="submit"
            disabled={savingSubmission}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] disabled:opacity-60 text-[#07090D] font-semibold text-xs sm:text-sm px-5 py-3 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {savingSubmission
              ? 'Saving...'
              : workshop.isStudentAssignment
                ? 'Save Portfolio Assignment Submission'
                : 'Save Build URL & Customizer'}
          </button>
        </form>
      </section>
    </div>
  );
};
