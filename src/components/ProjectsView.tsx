import { useState } from 'react';
import { CheckCircle2, Circle, Lock } from 'lucide-react';
import { api } from '../lib/api';
import type { PracticalProject, UserProfile } from '../types/course';
import { CopyablePromptCard, ImageWithFallback } from './ReusableBlocks';

interface ProjectsViewProps {
  projects: PracticalProject[];
  initialProjectId?: string;
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenAuth: () => void;
  onOpenCheckout: () => void;
}

export function ProjectsView({
  projects,
  initialProjectId,
  user,
  onUserUpdated,
  onOpenAuth,
  onOpenCheckout,
}: ProjectsViewProps) {
  const [selectedId, setSelectedId] = useState(initialProjectId || projects[0]?.id || '');
  const [savingIdx, setSavingIdx] = useState<number | null>(null);

  const active = projects.find((p) => p.id === selectedId) || projects[0];
  if (!active) return null;

  const checkedList = user?.projectChecklistProgress[active.id] || [];
  const totalChecks = active.testingChecklist.length;
  const pct = totalChecks > 0 ? Math.round((checkedList.length / totalChecks) * 100) : 0;

  const handleToggleChecklist = async (idx: number) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setSavingIdx(idx);
    try {
      const res = await api.toggleProjectChecklist(active.id, idx);
      onUserUpdated(res.user);
    } finally {
      setSavingIdx(null);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-14 space-y-8">
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-medium text-[#1D4ED8]">Module 8 · Practical Projects Track</p>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
          Five Progressive Real-World Client Projects
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Every project follows the complete 10-stage professional agency workflow: Brief, Learning Objectives, Client Requirements, Planning, Design Direction, AI Prompts, Implementation, Interactive Testing Checklist, Deployment, and Final Deliverables.
        </p>
      </header>

      {/* Project Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {projects.map((proj) => {
          const isSelected = proj.id === active.id;
          const done = user?.projectChecklistProgress[proj.id]?.length || 0;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedId(proj.id)}
              className={`px-4 py-2.5 rounded-lg border text-left transition-colors shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <p className={`text-[11px] ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                0{proj.order} · {proj.level} {user ? `· ${done}/${proj.testingChecklist.length}` : ''}
              </p>
              <p className="text-xs font-semibold mt-0.5 whitespace-nowrap">
                {proj.title.replace(/^Project \d+:\s*|^Final Project:\s*/, '')}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Project Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Hero visual + 1. Project Brief */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            {active.imageUrl ? (
              <div className="aspect-[16/9] max-h-[340px] w-full bg-slate-100 overflow-hidden">
                <ImageWithFallback
                  src={active.imageUrl}
                  alt={active.title}
                  fallbackTitle={active.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="p-8 bg-[#0F172A] text-white">
                <p className="text-xs font-mono text-slate-400">Final Independent Capstone</p>
                <h2 className="text-2xl font-display font-bold mt-2">{active.title}</h2>
                <p className="text-sm text-slate-300 mt-1">{active.subtitle}</p>
              </div>
            )}

            <div className="p-6 space-y-3">
              <p className="text-xs text-slate-500">
                1. Project Brief <span aria-hidden="true">·</span> {active.level}
              </p>
              <h2 className="text-2xl font-display font-bold text-slate-900">{active.title}</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{active.brief}</p>
            </div>
          </div>

          {/* 2. Learning Objectives & 3. Client Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">2. Learning Objectives</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {active.learningObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">3. Client Requirements</h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                {active.clientRequirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* 4. Website Planning & 5. Design Direction */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">4. Website Planning</h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                {active.websitePlanning.map((plan) => (
                  <li key={plan}>{plan}</li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">5. Design Direction</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{active.designDirection}</p>
            </div>
          </section>

          {/* 6. AI Prompts */}
          <section className="space-y-3">
            <h3 className="text-base font-display font-semibold text-slate-900">6. Copyable AI Prompts</h3>
            {active.order > 1 && !user?.hasPremiumAccess ? (
              <div className="p-6 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Full Project Prompt Pack (Premium)</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Project 1 prompts are free to try. Unlock the full course to copy prompts for Projects 2–5.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer whitespace-nowrap"
                >
                  Unlock Full Course
                </button>
              </div>
            ) : (
              active.aiPrompts.map((prompt) => <CopyablePromptCard key={prompt.id} prompt={prompt} />)
            )}
          </section>

          {/* 7. Step-by-Step Implementation */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">7. Step-by-Step Implementation</h3>
            <ol className="space-y-3">
              {active.stepByStepImplementation.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 9. Deployment & 10. Final Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">9. Deployment</h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                {active.deployment.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">10. Final Deliverables</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {active.finalDeliverables.map((deliv) => (
                  <li key={deliv} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Sticky 8. Interactive Testing Checklist */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-slate-900">8. Interactive Testing Checklist</span>
              <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">{pct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-[#047857] transition-all duration-200" style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {user
                ? 'Tick off each verification step as you test your build.'
                : 'Sign in to save your project QA checklist progress.'}
            </p>
          </div>

          <div className="space-y-2">
            {active.testingChecklist.map((item, idx) => {
              const checked = checkedList.includes(idx);
              return (
                <button
                  key={item}
                  type="button"
                  disabled={savingIdx === idx}
                  onClick={() => handleToggleChecklist(idx)}
                  className={`w-full p-3 rounded-lg border text-left text-xs leading-relaxed flex items-start gap-2.5 transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#047857]/30 bg-[#ECFDF5]/60 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className={checked ? 'line-through text-slate-500' : ''}>{item}</span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
