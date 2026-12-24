import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  GitCommit,
  Monitor,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import type { MockupType } from '../types/course';

interface InteractiveMockupProps {
  type: MockupType;
}

export const InteractiveMockup: React.FC<InteractiveMockupProps> = ({ type }) => {
  if (type === 'responsive-viewport') return <ResponsiveViewportMockup />;
  if (type === 'devtools-network') return <DevToolsNetworkMockup />;
  if (type === 'stitch-hierarchy') return <StitchHierarchyMockup />;
  if (type === 'env-audit') return <EnvAuditMockup />;
  return <GithubTimelineMockup />;
};

const ResponsiveViewportMockup: React.FC = () => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#0A0D14]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
            Interactive Walkthrough · Responsive Breakpoints
          </p>
          <p className="text-sm font-medium text-white mt-0.5">
            Inspect how the same salon booking section adapts from 1280px desktop to 375px phone
          </p>
        </div>
        <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#141A26] p-1">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              viewport === 'desktop' ? 'bg-[#D9AE5F] text-[#07090D]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Desktop 1280px
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              viewport === 'mobile' ? 'bg-[#D9AE5F] text-[#07090D]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Phone 375px
          </button>
        </div>
      </div>

      <div className="p-6 flex flex-col items-center bg-[#07090D]">
        <div
          className={`w-full transition-all duration-300 rounded-xl border border-white/15 bg-[#111622] overflow-hidden ${
            viewport === 'desktop' ? 'max-w-2xl' : 'max-w-[310px]'
          }`}
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#0B0F17]">
            <span className="font-display text-xs font-semibold text-white">Crown & Blade</span>
            {viewport === 'desktop' ? (
              <div className="flex items-center gap-4 text-[11px] text-slate-400">
                <span>Services</span>
                <span>Barbers</span>
                <span>Location</span>
                <span className="px-2.5 py-1 rounded bg-[#D9AE5F] text-[#07090D] font-semibold">Book Cut</span>
              </div>
            ) : (
              <span className="px-2.5 py-1 rounded bg-[#D9AE5F] text-[#07090D] text-[11px] font-semibold">Menu · Book</span>
            )}
          </div>

          <div className={`p-5 ${viewport === 'desktop' ? 'grid grid-cols-3 gap-4 items-center' : 'space-y-4'}`}>
            <div className={viewport === 'desktop' ? 'col-span-2' : ''}>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#D9AE5F]">Lekki Phase 1 · Open Daily</p>
              <h4 className="font-display text-lg font-semibold text-white mt-1 leading-snug">
                Precision grooming without the waiting room.
              </h4>
              <p className="text-xs text-slate-400 mt-1.5">
                Pick your barber, choose your slot, and confirm in 20 seconds.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A0E16] p-3 space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-300">Skin Fade + Beard</span>
                <span className="font-mono tabular-nums text-[#E8C276]">₦8,500</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-300">Executive Package</span>
                <span className="font-mono tabular-nums text-[#E8C276]">₦15,000</span>
              </div>
              <div className="w-full py-1.5 rounded bg-[#D9AE5F] text-[#07090D] text-center text-[11px] font-semibold">
                Reserve 4:30 PM
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-4 text-center max-w-xl">
          {viewport === 'desktop'
            ? 'At 1280px, CSS Grid places the headline and live price card side-by-side so nothing feels stretched.'
            : 'At 375px, the grid automatically collapses to 1 vertical column and the CTA stays thumb-friendly with zero horizontal scrollbar.'}
        </p>
      </div>
    </div>
  );
};

const DevToolsNetworkMockup: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const requests = [
    {
      method: 'GET',
      path: '/api/course/public',
      status: 200,
      time: '42ms',
      verdict: 'Healthy',
      explanation: '200 OK means the server found the curriculum syllabus and sent back clean JSON data.',
      payload: '{ "courseTitle": "Isaac Ameh Masterclass", "modules": 9 }',
    },
    {
      method: 'GET',
      path: '/api/lessons/m2-l1',
      status: 401,
      time: '11ms',
      verdict: 'Protected by Sign-In Gate',
      explanation:
        '401 Unauthorized is GOOD when a visitor is signed out—it proves the backend refuses to leak lesson content before sign-in.',
      payload: '{ "error": "Please sign in to access Isaac Ameh Masterclass lessons." }',
    },
    {
      method: 'POST',
      path: '/api/payments/verify',
      status: 200,
      time: '318ms',
      verdict: 'Server-Verified Paystack Payment',
      explanation:
        'The browser sent only the transaction reference. Your Express server secretly confirmed payment with Paystack before unlocking premium access.',
      payload: '{ "verified": true, "amountNgn": 10000, "couponCode": "FOUNDING10K" }',
    },
    {
      method: 'POST',
      path: '/api/coupons/validate',
      status: 400,
      time: '9ms',
      verdict: 'Rejected Expired / Invalid Coupon',
      explanation:
        '400 Bad Request tells the user clearly why their input failed without crashing the server.',
      payload: '{ "error": "Coupon SUMMER99 was not found." }',
    },
  ];

  const active = requests[selectedIdx];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0A0D14]">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#D9AE5F]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
            Browser DevTools · Network Inspector Simulation
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">Click any request row to inspect</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/10 divide-y divide-white/10">
          {requests.map((req, idx) => (
            <button
              key={req.path}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                idx === selectedIdx ? 'bg-[#D9AE5F]/10' : 'hover:bg-white/[0.03]'
              }`}
            >
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold text-sky-300 w-10 shrink-0">{req.method}</span>
                <span className="font-mono text-xs text-slate-200 truncate">{req.path}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 font-mono text-xs tabular-nums">
                <span className={req.status === 200 ? 'text-emerald-400' : 'text-amber-300'}>{req.status}</span>
                <span className="text-slate-500">{req.time}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-6 p-5 bg-[#090C12] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Response Payload</span>
            <span className="font-mono text-xs text-[#E8C276]">{active.verdict}</span>
          </div>
          <pre className="rounded-lg border border-white/10 bg-[#05070A] p-3.5 font-mono text-xs text-emerald-300 overflow-x-auto">
            {active.payload}
          </pre>
          <p className="text-sm text-slate-300 leading-relaxed">{active.explanation}</p>
        </div>
      </div>
    </div>
  );
};

const StitchHierarchyMockup: React.FC = () => {
  const [mode, setMode] = useState<'cliche' | 'studio'>('studio');

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#0A0D14]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
            Visual Design Critique · Spot Generic AI Slop vs. Studio Polish
          </p>
          <p className="text-sm text-white mt-0.5">
            Toggle to see what clients immediately recognise as amateur vs. agency-grade
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-white/10 bg-[#141A26] p-1">
          <button
            type="button"
            onClick={() => setMode('cliche')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              mode === 'cliche' ? 'bg-rose-500/20 text-rose-200 border border-rose-400/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Generic AI Output
          </button>
          <button
            type="button"
            onClick={() => setMode('studio')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
              mode === 'studio' ? 'bg-[#D9AE5F] text-[#07090D]' : 'text-slate-400 hover:text-white'
            }`}
          >
            Directed Studio Design
          </button>
        </div>
      </div>

      <div className="p-6 bg-[#07090D]">
        {mode === 'cliche' ? (
          <div className="rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-950/60 via-indigo-950/50 to-fuchsia-950/50 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-purple-500/30 text-purple-200 border border-purple-400/40">
                  AI Powered
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-pink-500/30 text-pink-200 border border-pink-400/40">
                  Best In Class
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-cyan-500/30 text-cyan-200 border border-cyan-400/40">
                  100% Fast
                </span>
              </div>
              <h4 className="text-lg font-bold bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                Welcome to Our Amazing Restaurant Website
              </h4>
              <p className="text-xs text-purple-200/80">
                We leverage innovative culinary synergies to deliver world-class dining experiences for everyone.
              </p>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 rounded bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                  Get Started
                </span>
                <span className="px-3 py-1.5 rounded bg-cyan-500 text-white text-xs">Learn More</span>
                <span className="px-3 py-1.5 rounded border border-white/30 text-white text-xs">Contact</span>
              </div>
            </div>
            <div className="h-32 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-xs text-purple-200/70">
              Generic right-side placeholder box
            </div>
          </div>
        ) : (
          <div className="relative rounded-xl border border-white/10 overflow-hidden bg-[#0E131D] p-7">
            <div className="max-w-lg space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AE5F]">
                Victoria Island · Wood-Fired Kitchen · Tue–Sun
              </p>
              <h4 className="font-display text-2xl font-semibold text-white leading-tight">
                Lagos coastal flavours, cooked slowly over open flame.
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Reserve an evening table in two clicks or browse tonight&apos;s grilled seafood and suya-glazed small plates.
              </p>
              <div className="pt-1 flex items-center gap-5">
                <span className="px-4 py-2 rounded-lg bg-[#D9AE5F] text-[#07090D] text-xs font-semibold">
                  Reserve a Table
                </span>
                <span className="text-xs text-slate-300 underline underline-offset-4">View Evening Menu</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 flex items-start gap-2.5 text-xs text-slate-300">
          {mode === 'cliche' ? (
            <>
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>
                Notice the giveaways: neon purple-pink gradient soup, 3 decorative pill badges, 3 competing buttons, generic AI copy (&quot;culinary synergies&quot;), and a lifeless right-side box.
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Directed studio result: calm obsidian backdrop, 1 crisp accent colour, real location details, 1 unmistakable primary CTA, and generous whitespace.
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const EnvAuditMockup: React.FC = () => {
  const [checkedKeys, setCheckedKeys] = useState<Record<string, 'client' | 'server'>>({
    VITE_CLERK_PUBLISHABLE_KEY: 'client',
    PAYSTACK_SECRET_KEY: 'server',
    SUPABASE_SERVICE_ROLE_KEY: 'server',
  });

  const keys = [
    {
      name: 'VITE_CLERK_PUBLISHABLE_KEY',
      correct: 'client' as const,
      reason: 'Publishable keys with VITE_ are designed to load the Clerk sign-in widget in the browser.',
    },
    {
      name: 'PAYSTACK_SECRET_KEY',
      correct: 'server' as const,
      reason: 'Must NEVER reach React/browser code. Only your Express server calls Paystack verify/initialize.',
    },
    {
      name: 'SUPABASE_SERVICE_ROLE_KEY',
      correct: 'server' as const,
      reason: 'Bypasses Row-Level Security! Exposing it in frontend JavaScript gives attackers full database control.',
    },
  ];

  const allSafe = keys.every((k) => checkedKeys[k.name] === k.correct);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-white/10 bg-[#0A0D14]">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
          Security Audit Lab · Client vs. Server Secrets
        </span>
        <span className={`inline-flex items-center gap-1.5 font-mono text-xs ${allSafe ? 'text-emerald-400' : 'text-rose-400'}`}>
          {allSafe ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
          {allSafe ? 'All keys safely placed' : 'Warning: Secret leaked to browser!'}
        </span>
      </div>

      <div className="divide-y divide-white/10">
        {keys.map((item) => {
          const placed = checkedKeys[item.name];
          const safe = placed === item.correct;
          return (
            <div key={item.name} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-white font-semibold">{item.name}</p>
                <p className={`text-xs mt-1 ${safe ? 'text-slate-400' : 'text-rose-300'}`}>{item.reason}</p>
              </div>
              <div className="inline-flex rounded-lg border border-white/10 bg-[#141A26] p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setCheckedKeys((prev) => ({ ...prev, [item.name]: 'client' }))}
                  className={`px-3 py-1 rounded text-xs font-mono cursor-pointer transition-colors ${
                    placed === 'client'
                      ? safe
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/25 text-rose-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Browser
                </button>
                <button
                  type="button"
                  onClick={() => setCheckedKeys((prev) => ({ ...prev, [item.name]: 'server' }))}
                  className={`px-3 py-1 rounded text-xs font-mono cursor-pointer transition-colors ${
                    placed === 'server'
                      ? safe
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Server .env
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const GithubTimelineMockup: React.FC = () => {
  const [activeCommit, setActiveCommit] = useState(2);
  const commits = [
    {
      hash: 'a1c9f02',
      label: 'Checkpoint 1',
      title: 'Homepage layout & responsive header verified',
      status: 'Working build',
      safe: true,
    },
    {
      hash: 'b4e7d19',
      label: 'Checkpoint 2',
      title: 'Supabase schema + Clerk auth gate connected',
      status: 'Working build',
      safe: true,
    },
    {
      hash: 'f82c10a',
      label: 'Broken AI Prompt',
      title: 'AI refactored checkout and broke mobile button alignment',
      status: 'Needs rollback',
      safe: false,
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0A0D14]">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-[#D9AE5F]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
            GitHub Safety Net · Click a Previous Commit to Restore
          </span>
        </div>
        {activeCommit === 2 ? (
          <button
            type="button"
            onClick={() => setActiveCommit(1)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#D9AE5F] text-[#07090D] text-xs font-semibold cursor-pointer hover:bg-[#E8C276]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Rollback to b4e7d19
          </button>
        ) : (
          <span className="font-mono text-xs text-emerald-400">Restored clean checkpoint</span>
        )}
      </div>

      <div className="p-5 space-y-2.5">
        {commits.map((c, idx) => (
          <button
            key={c.hash}
            type="button"
            onClick={() => setActiveCommit(idx)}
            className={`w-full text-left rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
              activeCommit === idx
                ? c.safe
                  ? 'border-emerald-400/40 bg-emerald-500/10'
                  : 'border-rose-400/40 bg-rose-500/10'
                : 'border-white/10 bg-[#0A0E16] hover:border-white/20'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <GitCommit className={`w-4 h-4 shrink-0 ${c.safe ? 'text-emerald-400' : 'text-rose-400'}`} />
              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">{c.title}</p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                  {c.hash} · {c.label}
                </p>
              </div>
            </div>
            <span className={`font-mono text-xs shrink-0 ${c.safe ? 'text-emerald-300' : 'text-rose-300'}`}>
              {activeCommit === idx ? `Active · ${c.status}` : c.status}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
