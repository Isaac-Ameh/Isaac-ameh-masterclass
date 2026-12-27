import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Cpu,
  Database,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { DiagramType } from '../types/course';

interface InteractiveDiagramProps {
  type: DiagramType;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ type }) => {
  switch (type) {
    case 'browser-server':
      return <BrowserServerDiagram />;
    case 'frontend-backend':
      return <FrontendBackendDiagram />;
    case 'api-lifecycle':
      return <ApiLifecycleDiagram />;
    case 'database-relations':
      return <DatabaseRelationsDiagram />;
    case 'auth-flow':
      return <AuthFlowDiagram />;
    case 'dev-lifecycle':
      return <DevLifecycleDiagram />;
    case 'ai-workflow':
      return <AiWorkflowDiagram />;
    default:
      return null;
  }
};

const DiagramShell: React.FC<{
  label: string;
  title: string;
  hint?: string;
  children: React.ReactNode;
}> = ({ label, title, hint, children }) => (
  <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
    <div className="px-5 py-3.5 border-b border-white/10 bg-[#0A0D14] flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">{label}</p>
        <h4 className="font-display text-base font-semibold text-white mt-0.5">{title}</h4>
      </div>
      {hint && <span className="font-mono text-[11px] text-slate-400">{hint}</span>}
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </div>
);

const BrowserServerDiagram: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      title: '1. Domain Lookup (DNS)',
      summary: 'You type a web address. DNS translates the human name (isaacameh.com) into the server IP address.',
    },
    {
      title: '2. HTTPS Request Sent',
      summary: 'Your browser sends an encrypted GET request over the internet asking for the page or JSON data.',
    },
    {
      title: '3. Server Processes Logic',
      summary: 'The backend server checks authentication, queries PostgreSQL/Supabase if needed, and prepares a response.',
    },
    {
      title: '4. Browser Renders UI',
      summary: 'HTML, CSS, and JavaScript arrive back and your browser paints the interactive interface on screen.',
    },
  ];

  return (
    <DiagramShell
      label="Interactive Architecture Diagram"
      title="How Browser, DNS, Server & Database Talk"
      hint="Click any stage"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
        {[
          { icon: Monitor, name: 'Browser', sub: 'Chrome / Safari' },
          { icon: Globe, name: 'DNS + HTTPS', sub: 'Encrypted route' },
          { icon: Server, name: 'Web Server', sub: 'Express / API' },
          { icon: Database, name: 'Database', sub: 'Supabase Postgres' },
        ].map((node, idx) => {
          const Icon = node.icon;
          const active = idx === step;
          return (
            <button
              key={node.name}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#D9AE5F] bg-[#D9AE5F]/10'
                  : 'border-white/10 bg-[#121722] hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className={`w-5 h-5 ${active ? 'text-[#E8C276]' : 'text-slate-400'}`} />
                <span className={`font-mono text-[11px] tabular-nums ${active ? 'text-[#E8C276] font-semibold' : 'text-slate-500'}`}>
                  0{idx + 1}
                </span>
              </div>
              <p className="font-display text-sm font-semibold text-white mt-3">{node.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">{node.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#080B10] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-[#E8C276]">{steps[step].title}</p>
          <p className="text-sm text-slate-300 mt-1">{steps[step].summary}</p>
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % steps.length)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9AE5F] text-[#07090D] text-xs font-semibold shrink-0 cursor-pointer hover:bg-[#E8C276]"
        >
          Next Step
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </DiagramShell>
  );
};

const FrontendBackendDiagram: React.FC = () => {
  const [layer, setLayer] = useState<'frontend' | 'backend' | 'database'>('frontend');
  const details = {
    frontend: {
      title: 'Frontend (The Restaurant Dining Room)',
      tools: 'HTML · CSS / Tailwind · JavaScript · React',
      bullets: [
        'Everything the visitor sees, taps, scrolls, and types into.',
        'Runs directly on the user’s phone or laptop browser—so NEVER store secrets here.',
        'Sends clean JSON requests to the backend whenever data must be saved or verified.',
      ],
    },
    backend: {
      title: 'Backend Server (The Private Kitchen)',
      tools: 'Node.js · Express · API Routes · Paystack & Clerk Webhooks',
      bullets: [
        'Verifies passwords, sessions, coupon discounts, and Paystack transactions securely.',
        'Holds secret API keys in server environment variables (.env) away from the browser.',
        'Decides who is allowed to view premium lessons or edit admin settings.',
      ],
    },
    database: {
      title: 'Database (The Locked Pantry & Ledger)',
      tools: 'Supabase PostgreSQL · Tables · Rows · Foreign Keys',
      bullets: [
        'Stores student profiles, completed lessons, bookings, coupons, and payment receipts permanently.',
        'Organises records into linked tables so updates stay consistent across every device.',
        'Protected by Row-Level Security (RLS) so one student cannot read another student’s private data.',
      ],
    },
  };

  return (
    <DiagramShell
      label="Interactive Architecture Diagram"
      title="Frontend vs. Backend vs. Database Separation"
      hint="Select a layer"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        {(
          [
            { key: 'frontend', label: 'Frontend', sub: 'Visible in browser', icon: Layers },
            { key: 'backend', label: 'Backend API', sub: 'Private server rules', icon: Cpu },
            { key: 'database', label: 'PostgreSQL DB', sub: 'Permanent storage', icon: Database },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = layer === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setLayer(item.key)}
              className={`rounded-xl border p-4 text-left cursor-pointer transition-all ${
                active ? 'border-[#D9AE5F] bg-[#D9AE5F]/10' : 'border-white/10 bg-[#121722] hover:border-white/25'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'text-[#E8C276]' : 'text-slate-400'}`} />
              <p className="font-display text-sm font-semibold text-white mt-2.5">{item.label}</p>
              <p className="text-xs text-slate-400">{item.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-base font-semibold text-white">{details[layer].title}</p>
          <span className="font-mono text-[11px] text-[#E8C276]">{details[layer].tools}</span>
        </div>
        <ul className="space-y-1.5 text-sm text-slate-300">
          {details[layer].bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="text-[#D9AE5F] mt-1">•</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </DiagramShell>
  );
};

const ApiLifecycleDiagram: React.FC = () => {
  const [verb, setVerb] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('POST');
  const verbs = {
    GET: {
      meaning: 'Read data without changing anything',
      example: 'GET /api/course/public',
      result: '200 OK — Returns syllabus modules, FAQs, and pricing',
    },
    POST: {
      meaning: 'Create a new record or run a protected action',
      example: 'POST /api/coupons/validate  { "code": "WELCOME20" }',
      result: '200 OK — Server verifies discount code and returns updated Naira total',
    },
    PUT: {
      meaning: 'Update an existing record on the server',
      example: 'PUT /api/admin/pricing  { "standardPriceNgn": 25000 }',
      result: '200 OK — Updated pricing saved permanently',
    },
    DELETE: {
      meaning: 'Remove an existing record (Admin/Owner verified)',
      example: 'DELETE /api/admin/coupons/cpn-123',
      result: '200 OK — Coupon removed from active list',
    },
  };

  return (
    <DiagramShell
      label="Interactive API Explorer"
      title="How API Requests Carry Instructions Between UI & Server"
      hint="Choose an HTTP method"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {(['GET', 'POST', 'PUT', 'DELETE'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setVerb(m)}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold cursor-pointer transition-colors ${
              verb === m
                ? 'bg-[#D9AE5F] text-[#07090D]'
                : 'border border-white/10 bg-[#121722] text-slate-300 hover:border-white/25'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 bg-[#080B10] p-4 space-y-2.5">
        <p className="text-sm text-white font-medium">{verbs[verb].meaning}</p>
        <div className="editorial-code-inset rounded-lg bg-[#05070A] border border-white/10 px-3.5 py-2.5 font-mono text-xs text-sky-300 overflow-x-auto">
          {verbs[verb].example}
        </div>
        <p className="font-mono text-xs text-emerald-400">{verbs[verb].result}</p>
      </div>
    </DiagramShell>
  );
};

const DatabaseRelationsDiagram: React.FC = () => {
  const [table, setTable] = useState<'users' | 'coupons' | 'payments'>('payments');
  const tables = {
    users: {
      cols: ['id (PK)', 'email (UNIQUE)', 'role', 'has_premium_access'],
      note: 'Each student or instructor has one unique ID. Foreign keys in other tables point back here.',
    },
    coupons: {
      cols: ['id (PK)', 'code (UNIQUE)', 'discount_type', 'value', 'max_uses', 'used_count'],
      note: 'Stores admin discount codes securely so checkout math always happens on the server.',
    },
    payments: {
      cols: ['id (PK)', 'reference (UNIQUE)', 'user_id (FK -> users)', 'coupon_code', 'amount_ngn', 'status'],
      note: 'Links every verified Paystack receipt to a specific student and optional coupon code.',
    },
  };

  return (
    <DiagramShell
      label="Interactive Relational Schema"
      title="Supabase PostgreSQL Tables Linked by Foreign Keys"
      hint="Inspect table columns"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {(['users', 'coupons', 'payments'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTable(t)}
            className={`rounded-xl border p-4 text-left cursor-pointer transition-all ${
              table === t ? 'border-[#D9AE5F] bg-[#D9AE5F]/10' : 'border-white/10 bg-[#121722] hover:border-white/25'
            }`}
          >
            <p className="font-mono text-xs font-semibold text-[#E8C276]">{t}</p>
            <div className="mt-2 space-y-1">
              {tables[t].cols.map((c) => (
                <p key={c} className="font-mono text-[11px] text-slate-300">
                  {c}
                </p>
              ))}
            </div>
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-300 bg-[#080B10] border border-white/10 rounded-xl p-4">{tables[table].note}</p>
    </DiagramShell>
  );
};

const AuthFlowDiagram: React.FC = () => {
  const [role, setRole] = useState<'guest' | 'student' | 'admin'>('student');
  const matrix = {
    guest: {
      icon: Lock,
      title: 'Signed-Out Visitor',
      allowed: 'Public landing page, curriculum overview, FAQ, and Sign-In Gate.',
      blocked: 'All lesson bodies, interactive labs, project workspaces, and Admin Studio (HTTP 401).',
    },
    student: {
      icon: UserCheck,
      title: 'Authenticated Student (Clerk / Session)',
      allowed: 'All free lessons immediately, saved progress & project checklists, plus all premium modules once Paystack or manual grant is verified.',
      blocked: 'Instructor Admin Studio, coupon creation, and other students’ accounts (HTTP 403).',
    },
    admin: {
      icon: ShieldCheck,
      title: 'Instructor Admin (mularn622@gmail.com)',
      allowed: 'Full curriculum editing, coupon creation, YouTube oEmbed verification, student enrolment & Paystack audit.',
      blocked: 'No other email address can claim instructor ownership.',
    },
  };

  const Icon = matrix[role].icon;

  return (
    <DiagramShell
      label="Authentication & Authorisation"
      title="Sign-In Gate + Role-Based Permissions (RBAC)"
      hint="Simulate user role"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {(['guest', 'student', 'admin'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`px-4 py-2 rounded-lg text-xs font-medium capitalize cursor-pointer transition-colors ${
              role === r ? 'bg-[#D9AE5F] text-[#07090D] font-semibold' : 'border border-white/10 bg-[#121722] text-slate-300'
            }`}
          >
            {r === 'admin' ? 'Instructor Admin' : r === 'guest' ? 'Signed-Out Visitor' : 'Signed-In Student'}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 bg-[#080B10] p-5 space-y-3">
        <div className="flex items-center gap-2.5">
          <Icon className="w-5 h-5 text-[#E8C276]" />
          <p className="font-display text-base font-semibold text-white">{matrix[role].title}</p>
        </div>
        <p className="text-sm text-emerald-300">
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 mr-2">Allowed:</span>
          {matrix[role].allowed}
        </p>
        <p className="text-sm text-rose-300">
          <span className="font-mono text-xs uppercase tracking-wider text-rose-400 mr-2">Blocked by Server:</span>
          {matrix[role].blocked}
        </p>
      </div>
    </DiagramShell>
  );
};

const DevLifecycleDiagram: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const phases = [
    { name: 'Discover', detail: 'Interview the client, define goals, pages, user roles, and non-negotiable constraints.' },
    { name: 'Design', detail: 'Explore layout hierarchy and visual mood in Google Stitch before writing code.' },
    { name: 'Build', detail: 'Generate and iterate features one focused prompt at a time in Google AI Studio.' },
    { name: 'Connect', detail: 'Wire Supabase database, Clerk auth, Paystack payments, and Resend email notifications.' },
    { name: 'Verify', detail: 'Test every mobile screen, error state, coupon calculation, and secret boundary.' },
    { name: 'Deploy', detail: 'Push clean checkpoints to GitHub, connect custom domain + HTTPS, and monitor live traffic.' },
  ];

  return (
    <DiagramShell
      label="Website Development Lifecycle"
      title="The 6 Stages From Client Brief to Live Domain"
      hint="Explore each stage"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
        {phases.map((p, idx) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setPhase(idx)}
            className={`rounded-lg border px-3 py-2.5 text-left cursor-pointer transition-colors ${
              idx === phase
                ? 'border-[#D9AE5F] bg-[#D9AE5F]/15 text-white'
                : 'border-white/10 bg-[#121722] text-slate-300 hover:border-white/25'
            }`}
          >
            <span className="font-mono text-[10px] text-[#E8C276] block">0{idx + 1}</span>
            <span className="text-xs font-semibold">{p.name}</span>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 bg-[#080B10] p-4 flex items-center gap-3">
        <KeyRound className="w-4 h-4 text-[#D9AE5F] shrink-0" />
        <p className="text-sm text-slate-200">{phases[phase].detail}</p>
      </div>
    </DiagramShell>
  );
};

const AiWorkflowDiagram: React.FC = () => {
  const [active, setActive] = useState(0);
  const stages = [
    {
      tool: 'ChatGPT / Claude / Gemini',
      role: 'Specification Architect',
      output: 'Structured client brief, page map, user flows, and Supabase table schema.',
    },
    {
      tool: 'Google Stitch',
      role: 'Visual Art Director',
      output: 'High-contrast layout direction, typography scale, spacing rhythm, and mobile structure.',
    },
    {
      tool: 'Google AI Studio',
      role: 'Iterative Builder',
      output: 'Working React + Express + Supabase + Clerk + Paystack codebase built piece-by-piece.',
    },
    {
      tool: 'Human Director (You)',
      role: 'Quality & Security Gate',
      output: 'Tests real edge cases, audits secrets, commits checkpoints to GitHub, and launches.',
    },
  ];

  return (
    <DiagramShell
      label="AI-Assisted Production Pipeline"
      title="How Each AI Tool Fits Into One Professional Workflow"
      hint="Click any tool"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {stages.map((st, idx) => (
          <button
            key={st.tool}
            type="button"
            onClick={() => setActive(idx)}
            className={`rounded-xl border p-4 text-left cursor-pointer transition-all ${
              idx === active
                ? 'border-[#D9AE5F] bg-[#D9AE5F]/10'
                : 'border-white/10 bg-[#121722] hover:border-white/25'
            }`}
          >
            <Compass className={`w-4 h-4 ${idx === active ? 'text-[#E8C276]' : 'text-slate-400'}`} />
            <p className="font-display text-sm font-semibold text-white mt-2">{st.tool}</p>
            <p className="font-mono text-[11px] text-slate-400 mt-0.5">{st.role}</p>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 bg-[#080B10] p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#D9AE5F]">Deliverable produced</p>
        <p className="text-sm text-slate-200 mt-1">{stages[active].output}</p>
      </div>
    </DiagramShell>
  );
};
