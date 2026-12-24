import React, { useState } from 'react';
import {
  CheckCircle2,
  CheckSquare,
  ClipboardList,
  Layers,
  Lock,
  Rocket,
  Square,
} from 'lucide-react';
import type { PracticalProject, UserProfile } from '../types/course';
import { CopyablePromptCard, ImageWithFallback } from './ReusableBlocks';

interface ProjectsViewProps {
  projects: PracticalProject[];
  user: UserProfile;
  onToggleChecklist: (projectId: string, checkIndex: number) => Promise<void>;
  onOpenCheckout: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  user,
  onToggleChecklist,
  onOpenCheckout,
}) => {
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? '');
  const [savingIdx, setSavingIdx] = useState<number | null>(null);

  const active = projects.find((p) => p.id === selectedId) || projects[0];
  if (!active) return null;

  const isLocked = active.order > 1 && !user.hasPremiumAccess;
  const checkedIndices = user.projectChecklistProgress[active.id] || [];
  const heroImg = active.imageUrl || '/src/assets/images/backdrop_portfolio_cinema_1798074833063.jpg';

  const handleToggle = async (idx: number) => {
    setSavingIdx(idx);
    try {
      await onToggleChecklist(active.id, idx);
    } finally {
      setSavingIdx(null);
    }
  };

  return (
    <div className="bg-[#07090D] min-h-[calc(100vh-4rem)] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
            Practical Build Lab · 5 Client Projects
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            From client brief to tested, live URL
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Every project includes structured client requirements, design direction, copy-ready AI prompts, and a saved QA checklist. Project 1 is unlocked for all signed-in students.
          </p>
        </header>

        {/* Project Selector Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {projects.map((proj) => {
            const selected = proj.id === active.id;
            const locked = proj.order > 1 && !user.hasPremiumAccess;
            const doneCount = (user.projectChecklistProgress[proj.id] || []).length;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedId(proj.id)}
                className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  selected
                    ? 'border-[#D9AE5F] bg-[#D9AE5F]/12 text-white'
                    : 'border-white/10 bg-[#0D1119] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#E8C276]">
                    0{proj.order} · {proj.level}
                  </span>
                  {locked && <Lock className="w-3.5 h-3.5 text-slate-500" />}
                </div>
                <p className="font-display text-sm font-semibold mt-1.5 line-clamp-1">{proj.title}</p>
                <p className="font-mono text-[11px] tabular-nums text-slate-400 mt-1">
                  QA {doneCount}/{proj.testingChecklist.length}
                </p>
              </button>
            );
          })}
        </div>

        {/* Widescreen Project Stage */}
        <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
          <div className="relative h-64 sm:h-80 w-full">
            <ImageWithFallback src={heroImg} alt={active.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1119] via-[#07090D]/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8C276]">
                Project 0{active.order} · {active.level}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">{active.title}</h2>
              <p className="text-sm sm:text-base text-slate-200 max-w-3xl">{active.subtitle}</p>
            </div>
          </div>

          {isLocked ? (
            <div className="p-8 sm:p-12 text-center space-y-4">
              <Lock className="w-6 h-6 text-[#D9AE5F] mx-auto" />
              <h3 className="font-display text-2xl font-semibold text-white">
                Unlock Projects 2–5 with Full Masterclass Access
              </h3>
              <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {active.brief}
              </p>
              <button
                type="button"
                onClick={onOpenCheckout}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-6 py-3.5 cursor-pointer"
              >
                Unlock All 5 Client Projects (Coupon Eligible)
              </button>
            </div>
          ) : (
            <div className="p-6 sm:p-8 space-y-10">
              <p className="text-base text-slate-200 leading-relaxed max-w-3xl">{active.brief}</p>

              {/* Brief, Requirements, Planning */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F] flex items-center gap-2">
                    <ClipboardList className="w-4 h-4" />
                    Client Requirements
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {active.clientRequirements.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#D9AE5F]">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F] flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    Architecture &amp; Planning
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {active.websitePlanning.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <span className="text-[#D9AE5F]">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F] flex items-center gap-2">
                    <Rocket className="w-4 h-4" />
                    Design Direction
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">{active.designDirection}</p>
                </div>
              </div>

              {/* Prompts */}
              <section className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-white">Copy-Ready Build Prompts</h3>
                <div className="space-y-4">
                  {active.aiPrompts.map((pt) => (
                    <CopyablePromptCard key={pt.id} template={pt} />
                  ))}
                </div>
              </section>

              {/* Implementation & Deployment */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-xl border border-white/10 bg-[#080B10] p-6 space-y-3">
                  <h3 className="font-display text-lg font-semibold text-white">Step-by-Step Build Plan</h3>
                  <ol className="space-y-2.5 text-sm text-slate-300">
                    {active.stepByStepImplementation.map((s, i) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#E8C276] tabular-nums mt-0.5">0{i + 1}</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#080B10] p-6 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-white">Deployment &amp; Final Deliverables</h3>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {active.deployment.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#D9AE5F] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-white/10 space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                      Deliverables to hand your client
                    </p>
                    {active.finalDeliverables.map((del) => (
                      <p key={del} className="text-xs text-slate-300">
                        • {del}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Persisted QA Testing Checklist */}
              <section className="rounded-2xl border border-[#D9AE5F]/30 bg-[#080B10] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
                      Interactive Quality Assurance Checklist
                    </p>
                    <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                      Verify every item before sending the live link
                    </h3>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#E8C276]">
                    {checkedIndices.length} / {active.testingChecklist.length} Verified
                  </span>
                </div>

                <div className="space-y-2">
                  {active.testingChecklist.map((item, idx) => {
                    const checked = checkedIndices.includes(idx);
                    return (
                      <button
                        key={item}
                        type="button"
                        disabled={savingIdx === idx}
                        onClick={() => handleToggle(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                          checked
                            ? 'border-emerald-400/35 bg-emerald-950/20 text-emerald-100'
                            : 'border-white/10 bg-[#0D1119] text-slate-200 hover:border-white/25'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-sm ${checked ? 'line-through opacity-80' : ''}`}>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
