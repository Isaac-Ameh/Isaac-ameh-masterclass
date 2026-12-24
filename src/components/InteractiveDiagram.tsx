import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Monitor,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { DiagramType } from '../types/course';

interface InteractiveDiagramProps {
  type: DiagramType;
}

export function InteractiveDiagram({ type }: InteractiveDiagramProps) {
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
}

function BrowserServerDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    {
      label: '1. Visitor Enters Domain',
      title: 'Browser asks DNS where the site lives',
      detail:
        'When a client types oakandsteel.ng, the browser looks up the server IP address through DNS—just like looking up a shop’s GPS coordinates from its street name.',
      activeEdge: 0,
    },
    {
      label: '2. HTTP Request Sent',
      title: 'Browser sends a structured request over HTTPS',
      detail:
        'The browser requests the homepage or booking endpoint securely over encrypted HTTPS, including any session token or form details.',
      activeEdge: 1,
    },
    {
      label: '3. Server Processes Logic',
      title: 'Hosting server runs rules and checks database',
      detail:
        'Your server checks permissions, reads required data (such as services, lessons, or bookings), and prepares a clean response.',
      activeEdge: 2,
    },
    {
      label: '4. Response Rendered',
      title: 'Browser paints the interface on screen',
      detail:
        'The server returns HTML, CSS, JavaScript, or JSON data. The browser renders the visual page on desktop or mobile in milliseconds.',
      activeEdge: 3,
    },
  ];

  const current = steps[step];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <p className="text-xs font-medium text-slate-500">Interactive Architecture Diagram</p>
          <h4 className="text-base font-semibold text-slate-900">
            Browser &amp; Server Communication Cycle
          </h4>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStep(idx)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                step === idx
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 bg-[#F8FAFC] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
          <svg viewBox="0 0 560 220" className="w-full max-w-[540px] h-auto" role="img" aria-label="Browser to DNS to Server communication diagram">
            {/* Nodes */}
            <g>
              <rect
                x="16"
                y="62"
                width="136"
                height="96"
                rx="10"
                fill={step === 0 || step === 3 ? '#EFF6FF' : '#FFFFFF'}
                stroke={step === 0 || step === 3 ? '#1D4ED8' : '#CBD5E1'}
                strokeWidth="2"
              />
              <text x="84" y="100" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
                Visitor Browser
              </text>
              <text x="84" y="122" textAnchor="middle" className="fill-slate-500 text-[11px]">
                Chrome / Safari
              </text>
              <text x="84" y="140" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                Laptop or Phone
              </text>
            </g>

            <g>
              <rect
                x="212"
                y="18"
                width="136"
                height="66"
                rx="10"
                fill={step === 0 ? '#EFF6FF' : '#FFFFFF'}
                stroke={step === 0 ? '#1D4ED8' : '#CBD5E1'}
                strokeWidth="2"
              />
              <text x="280" y="48" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
                Domain / DNS
              </text>
              <text x="280" y="66" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                Name → IP Address
              </text>
            </g>

            <g>
              <rect
                x="408"
                y="62"
                width="136"
                height="96"
                rx="10"
                fill={step === 1 || step === 2 ? '#EFF6FF' : '#FFFFFF'}
                stroke={step === 1 || step === 2 ? '#1D4ED8' : '#CBD5E1'}
                strokeWidth="2"
              />
              <text x="476" y="100" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
                Hosting Server
              </text>
              <text x="476" y="122" textAnchor="middle" className="fill-slate-500 text-[11px]">
                API + Database
              </text>
              <text x="476" y="140" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                Always Online
              </text>
            </g>

            {/* DNS lookup edge */}
            <path
              d="M 152 84 Q 182 48 212 48"
              fill="none"
              stroke={step === 0 ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={step === 0 ? '2.5' : '1.5'}
              className={step === 0 ? 'animate-signal-flow' : ''}
            />

            {/* Request edge */}
            <path
              d="M 152 108 L 408 108"
              fill="none"
              stroke={step === 1 ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={step === 1 ? '2.5' : '1.5'}
              className={step === 1 ? 'animate-signal-flow' : ''}
            />
            <text x="280" y="101" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
              HTTPS Request (GET / POST) →
            </text>

            {/* Response edge */}
            <path
              d="M 408 142 L 152 142"
              fill="none"
              stroke={step === 3 ? '#047857' : '#CBD5E1'}
              strokeWidth={step === 3 ? '2.5' : '1.5'}
              className={step === 3 ? 'animate-signal-flow' : ''}
            />
            <text x="280" y="160" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
              ← Response (200 OK + Page / JSON)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] mb-1">{current.label}</p>
            <h5 className="text-base font-semibold text-slate-900 mb-2">{current.title}</h5>
            <p className="text-sm text-slate-600 leading-relaxed">{current.detail}</p>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep((s) => (s === 0 ? steps.length - 1 : s - 1))}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Previous Step
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) % steps.length)}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] cursor-pointer"
            >
              Next Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FrontendBackendDiagram() {
  const [layer, setLayer] = useState<'frontend' | 'backend'>('frontend');

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <p className="text-xs font-medium text-slate-500">Interactive Boundary Explorer</p>
          <h4 className="text-base font-semibold text-slate-900">Frontend vs. Backend Trust Boundary</h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setLayer('frontend')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              layer === 'frontend' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Inspect Frontend
          </button>
          <button
            type="button"
            onClick={() => setLayer('backend')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              layer === 'backend' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Inspect Backend
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
        <div className={`p-6 transition-colors ${layer === 'frontend' ? 'bg-[#EFF6FF]/60' : 'bg-white'}`}>
          <div className="flex items-center gap-2 mb-3">
            <Monitor className="w-4 h-4 text-[#1D4ED8]" />
            <h5 className="text-sm font-semibold text-slate-900">Frontend (Runs in Visitor’s Browser)</h5>
          </div>
          <p className="text-xs text-slate-500 mb-4">Visible to everyone. Treat as public presentation only.</p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
              <span>HTML structure, Tailwind CSS styling, typography, and mobile layouts</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
              <span>React interactive components, forms, tabs, and live visual feedback</span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-[#BE123C] shrink-0 mt-0.5" />
              <span>NEVER store Paystack secret keys, database passwords, or admin passcodes here</span>
            </li>
          </ul>
        </div>

        <div className={`p-6 transition-colors ${layer === 'backend' ? 'bg-[#ECFDF5]/60' : 'bg-white'}`}>
          <div className="flex items-center gap-2 mb-3">
            <Server className="w-4 h-4 text-[#047857]" />
            <h5 className="text-sm font-semibold text-slate-900">Backend (Runs Privately on Your Server)</h5>
          </div>
          <p className="text-xs text-slate-500 mb-4">Protected vault. Enforces truth, payments, and permissions.</p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
              <span>Verifies user login tokens and checks Student vs. Admin role permissions</span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
              <span>Calls Paystack API with secret key to confirm ₦25,000 payment before unlocking lessons</span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
              <span>Reads and writes safely to PostgreSQL / Supabase using parameterized queries</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function ApiLifecycleDiagram() {
  const [scenario, setScenario] = useState<'free' | 'locked' | 'paid'>('free');

  const scenarios = {
    free: {
      method: 'GET',
      endpoint: '/api/lessons/les-0-1',
      authHeader: 'None (Public Visitor)',
      statusCode: '200 OK',
      statusTone: 'text-[#047857]',
      responseJson: `{
  "lesson": {
    "id": "les-0-1",
    "isFree": true,
    "locked": false,
    "content": { "summary": "Full lesson text..." }
  }
}`,
      explanation: 'Because the lesson is marked free on the server, anyone can read its full content immediately.',
    },
    locked: {
      method: 'GET',
      endpoint: '/api/lessons/les-6-1',
      authHeader: 'Bearer <free-student-token>',
      statusCode: '200 Locked Metadata Only',
      statusTone: 'text-[#B45309]',
      responseJson: `{
  "lesson": {
    "id": "les-6-1",
    "isFree": false,
    "locked": true,
    "title": "Tables, Supabase & Secrets"
  }
}`,
      explanation:
        'Notice the server strips out the private lesson content completely! Only the title, description, and learning objectives are returned.',
    },
    paid: {
      method: 'POST',
      endpoint: '/api/payments/verify',
      authHeader: 'Bearer <student-token>',
      statusCode: '200 Verified & Unlocked',
      statusTone: 'text-[#047857]',
      responseJson: `{
  "verified": true,
  "payment": { "amountNgn": 25000, "provider": "paystack" },
  "user": { "hasPremiumAccess": true }
}`,
      explanation:
        'The server verifies the Paystack reference directly with Paystack, confirms the Naira amount, and upgrades the account safely.',
    },
  };

  const active = scenarios[scenario];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <p className="text-xs font-medium text-slate-500">Interactive API Inspector</p>
          <h4 className="text-base font-semibold text-slate-900">API Request &amp; Server Response Simulator</h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setScenario('free')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              scenario === 'free' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Free Lesson
          </button>
          <button
            type="button"
            onClick={() => setScenario('locked')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              scenario === 'locked' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Locked Premium
          </button>
          <button
            type="button"
            onClick={() => setScenario('paid')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              scenario === 'paid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Paystack Verify
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200">
            <p className="text-xs font-medium text-slate-500 mb-2">1. Request sent by React Frontend</p>
            <p className="font-mono text-sm font-semibold text-slate-900">
              <span className="text-[#1D4ED8]">{active.method}</span> {active.endpoint}
            </p>
            <p className="font-mono text-xs text-slate-500 mt-1.5">Authorization: {active.authHeader}</p>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{active.explanation}</p>
        </div>

        <div className="p-4 rounded-lg bg-slate-900 text-slate-100">
          <div className="flex items-center justify-between text-xs mb-2 pb-2 border-b border-slate-800">
            <span className="text-slate-400">2. Server JSON Response</span>
            <span className={`font-mono font-medium ${active.statusTone === 'text-[#047857]' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {active.statusCode}
            </span>
          </div>
          <pre className="font-mono text-xs leading-relaxed overflow-x-auto text-slate-200">{active.responseJson}</pre>
        </div>
      </div>
    </div>
  );
}

function DatabaseRelationsDiagram() {
  const [selectedStudent, setSelectedStudent] = useState<'ada' | 'tunde'>('ada');

  const students = {
    ada: {
      id: 'usr_01',
      name: 'Adaeze Okafor',
      role: 'student',
      premium: 'true (Founding Rate)',
      payment: { ref: 'MANUAL-FOUNDING-01', amount: '₦10,000', status: 'manual_grant' },
      progress: '6 of 11 lessons completed',
    },
    tunde: {
      id: 'usr_02',
      name: 'Tunde Adeyemi',
      role: 'student',
      premium: 'true (Standard)',
      payment: { ref: 'BPA-94F2A1', amount: '₦25,000', status: 'verified (Paystack)' },
      progress: '3 of 11 lessons completed',
    },
  };

  const row = students[selectedStudent];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <p className="text-xs font-medium text-slate-500">Interactive PostgreSQL / Supabase Visualizer</p>
          <h4 className="text-base font-semibold text-slate-900">How Database Tables Relate via Foreign Keys</h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setSelectedStudent('ada')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              selectedStudent === 'ada' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Trace Student #1 (₦10k)
          </button>
          <button
            type="button"
            onClick={() => setSelectedStudent('tunde')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              selectedStudent === 'tunde' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Trace Student #2 (₦25k)
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F8FAFC]">
        <div className="rounded-lg border border-[#1D4ED8]/30 bg-white p-4">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
            <Database className="w-4 h-4 text-[#1D4ED8]" />
            <span className="font-mono text-xs font-semibold text-slate-900">users</span>
          </div>
          <dl className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between">
              <dt className="text-slate-500">id (PK)</dt>
              <dd className="text-[#1D4ED8] font-semibold">{row.id}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">name</dt>
              <dd className="text-slate-900">{row.name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">premium</dt>
              <dd className="text-[#047857]">{row.premium}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
            <Database className="w-4 h-4 text-[#047857]" />
            <span className="font-mono text-xs font-semibold text-slate-900">payments</span>
          </div>
          <dl className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between">
              <dt className="text-slate-500">user_id (FK)</dt>
              <dd className="text-[#1D4ED8] font-semibold">{row.id}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">reference</dt>
              <dd className="text-slate-900 truncate max-w-[130px]">{row.payment.ref}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">amount</dt>
              <dd className="text-slate-900 tabular-nums">{row.payment.amount}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
            <Database className="w-4 h-4 text-slate-700" />
            <span className="font-mono text-xs font-semibold text-slate-900">lesson_progress</span>
          </div>
          <dl className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between">
              <dt className="text-slate-500">user_id (FK)</dt>
              <dd className="text-[#1D4ED8] font-semibold">{row.id}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">status</dt>
              <dd className="text-slate-900">{row.progress}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="px-6 py-3 bg-white border-t border-slate-200 text-xs text-slate-600">
        Notice how <span className="font-mono text-[#1D4ED8] font-medium">{row.id}</span> connects the student’s profile, verified Naira payment receipt, and lesson completion records without duplicating their personal details.
      </div>
    </div>
  );
}

function AuthFlowDiagram() {
  const [role, setRole] = useState<'visitor' | 'free-student' | 'paid-student' | 'admin'>('visitor');

  const matrix = {
    visitor: {
      who: 'Not signed in',
      freeLessons: true,
      premiumLessons: false,
      adminStudio: false,
      note: 'Can explore the entire syllabus and read all free introductory lessons, but paid content is withheld by the server.',
    },
    'free-student': {
      who: 'Authenticated Student (Free Tier)',
      freeLessons: true,
      premiumLessons: false,
      adminStudio: false,
      note: 'Identity is verified (Authentication passed), yet Authorisation blocks premium lessons until payment is verified or granted.',
    },
    'paid-student': {
      who: 'Authenticated Student (Premium Verified)',
      freeLessons: true,
      premiumLessons: true,
      adminStudio: false,
      note: 'Both Authentication and Premium Authorisation pass—full access to Modules 1–8 and all practical projects.',
    },
    admin: {
      who: 'Course Instructor (Admin Role)',
      freeLessons: true,
      premiumLessons: true,
      adminStudio: true,
      note: 'Full permission to create/edit lessons, upload diagrams, manage YouTube resources, and grant student access.',
    },
  };

  const active = matrix[role];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <p className="text-xs font-medium text-slate-500">Interactive Access Matrix</p>
          <h4 className="text-base font-semibold text-slate-900">Authentication vs. Authorisation Simulator</h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg flex-wrap">
          {(['visitor', 'free-student', 'paid-student', 'admin'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer capitalize whitespace-nowrap ${
                role === r ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {r.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm text-slate-700">
          <KeyRound className="w-4 h-4 text-[#1D4ED8]" />
          <span className="font-semibold text-slate-900">Active Identity:</span> {active.who}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { name: 'Free Intro Lessons', allowed: active.freeLessons },
            { name: 'Premium Modules (₦25k)', allowed: active.premiumLessons },
            { name: 'Admin Course Studio', allowed: active.adminStudio },
          ].map((perm) => (
            <div
              key={perm.name}
              className={`p-3.5 rounded-lg border flex items-center justify-between ${
                perm.allowed ? 'bg-[#ECFDF5]/60 border-[#047857]/25' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-xs font-medium text-slate-800">{perm.name}</span>
              {perm.allowed ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Allowed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Lock className="w-3.5 h-3.5" /> Blocked
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-600">{active.note}</p>
      </div>
    </div>
  );
}

function DevLifecycleDiagram() {
  const [stageIdx, setStageIdx] = useState(0);
  const stages = [
    { name: '1. Discovery', summary: 'Interview the client, clarify business goals, audience, and whether they need a website or web app.' },
    { name: '2. Planning', summary: 'Map pages, user journeys, and database tables using ChatGPT, Claude, or Gemini before building.' },
    { name: '3. Visual Design', summary: 'Establish visual hierarchy, colour discipline, and responsive references in Google Stitch.' },
    { name: '4. AI Build', summary: 'Implement modular pages and backend routes iteratively in Google AI Studio.' },
    { name: '5. QA & Security', summary: 'Test every button on mobile, verify server-side permissions, and confirm zero exposed secrets.' },
    { name: '6. Launch & Handover', summary: 'Save milestones in GitHub, connect domain & HTTPS, and hand over clear client documentation.' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
        <p className="text-xs font-medium text-slate-500">Interactive Lifecycle Navigator</p>
        <h4 className="text-base font-semibold text-slate-900">The 6-Stage Website Development Lifecycle</h4>
      </div>
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {stages.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`px-3 py-2.5 text-left rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                stageIdx === idx
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
          <Layers className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-slate-900 mb-1">{stages[stageIdx].name}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{stages[stageIdx].summary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiWorkflowDiagram() {
  const [selected, setSelected] = useState(0);
  const nodes = [
    {
      tool: 'Client Brief',
      role: 'Human Discovery',
      detail: 'Gather business objectives, pricing, real content, and scope limits.',
      icon: Globe,
    },
    {
      tool: 'ChatGPT / Claude / Gemini',
      role: 'Specification & Prompts',
      detail: 'Convert messy notes into structured page blueprints and step-by-step instructions.',
      icon: Sparkles,
    },
    {
      tool: 'Google Stitch',
      role: 'Visual UI/UX Design',
      detail: 'Refine hierarchy, typography, spacing, and mobile direction before coding.',
      icon: Monitor,
    },
    {
      tool: 'Google AI Studio',
      role: 'Iterative Web Build',
      detail: 'Generate clean React components, backend routes, and interactive pages step by step.',
      icon: Layers,
    },
    {
      tool: 'Supabase / Clerk / Paystack',
      role: 'Real Backend Services',
      detail: 'Add persistent PostgreSQL tables, authentication, and server-verified Naira payments.',
      icon: Database,
    },
    {
      tool: 'GitHub & Hosting',
      role: 'Version Control & Launch',
      detail: 'Back up working versions, keep secrets out of code, test thoroughly, and publish live.',
      icon: ShieldCheck,
    },
  ];

  const active = nodes[selected];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
        <p className="text-xs font-medium text-slate-500">Interactive Workflow Pipeline</p>
        <h4 className="text-base font-semibold text-slate-900">End-to-End AI-Assisted Website Delivery</h4>
      </div>
      <div className="p-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {nodes.map((node, idx) => (
            <div key={node.tool} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelected(idx)}
                className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  selected === idx
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {idx + 1}. {node.tool}
              </button>
              {idx < nodes.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />}
            </div>
          ))}
        </div>

        <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
          <active.icon className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">{active.role}</p>
            <p className="text-sm font-semibold text-slate-900 mb-1">{active.tool}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{active.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
