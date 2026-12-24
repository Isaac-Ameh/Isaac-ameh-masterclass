import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  ImagePlus,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Unlock,
  Users,
  Video,
} from 'lucide-react';
import { api } from '../lib/api';
import type {
  CoursePricing,
  DiagramType,
  Lesson,
  Module,
  PaymentRecord,
  PromptTemplate,
  UploadedDiagram,
  UserProfile,
} from '../types/course';
import { formatNaira } from './ReusableBlocks';

interface AdminDashboardViewProps {
  user: UserProfile | null;
  adminClaimed: boolean;
  onRequireAdminAuth: () => void;
  onCourseMutated: () => void;
}

type AdminTab = 'curriculum' | 'resources' | 'students' | 'payments';

export function AdminDashboardView({
  user,
  adminClaimed,
  onRequireAdminAuth,
  onCourseMutated,
}: AdminDashboardViewProps) {
  const [tab, setTab] = useState<AdminTab>('curriculum');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [modules, setModules] = useState<Module[]>([]);
  const [prompts, setPrompts] = useState<PromptTemplate[]>([]);
  const [pricing, setPricing] = useState<CoursePricing | null>(null);
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  // Selected module for editing
  const [selectedModuleId, setSelectedModuleId] = useState<string>('');

  // Module form
  const [editingModuleId, setEditingModuleId] = useState<string>('');
  const [modNumber, setModNumber] = useState<number>(9);
  const [modCode, setModCode] = useState('');
  const [modTitle, setModTitle] = useState('');
  const [modSubtitle, setModSubtitle] = useState('');
  const [modDescription, setModDescription] = useState('');
  const [modObjectivesText, setModObjectivesText] = useState('');

  // Lesson form
  const [editingLessonId, setEditingLessonId] = useState<string>('');
  const [lesTitle, setLesTitle] = useState('');
  const [lesDescription, setLesDescription] = useState('');
  const [lesDuration, setLesDuration] = useState(15);
  const [lesIsFree, setLesIsFree] = useState(false);
  const [lesStatus, setLesStatus] = useState<'published' | 'outline'>('published');
  const [lesObjectivesText, setLesObjectivesText] = useState('');
  const [lesSummary, setLesSummary] = useState('');
  const [lesDiagramType, setLesDiagramType] = useState<DiagramType | ''>('');
  const [lesTakeawaysText, setLesTakeawaysText] = useState('');
  const [lesUploadedDiagrams, setLesUploadedDiagrams] = useState<UploadedDiagram[]>([]);
  const [diagramCaption, setDiagramCaption] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // Video form
  const [vidModuleId, setVidModuleId] = useState('');
  const [editingVidId, setEditingVidId] = useState('');
  const [vidTitle, setVidTitle] = useState('');
  const [vidCreator, setVidCreator] = useState('');
  const [vidUrl, setVidUrl] = useState('');
  const [vidLearn, setVidLearn] = useState('');

  // Prompt form
  const [editingPromptId, setEditingPromptId] = useState('');
  const [promptTitle, setPromptTitle] = useState('');
  const [promptTool, setPromptTool] = useState<PromptTemplate['tool']>('ChatGPT');
  const [promptUseCase, setPromptUseCase] = useState('');
  const [promptBody, setPromptBody] = useState('');

  // Manual student enrol form (supports first student ₦10,000 discount)
  const [stuName, setStuName] = useState('');
  const [stuEmail, setStuEmail] = useState('');
  const [stuPassword, setStuPassword] = useState('');
  const [stuAmount, setStuAmount] = useState(10000);
  const [stuNote, setStuNote] = useState('First-student founding discount (₦10,000)');

  // Pricing form
  const [stdPrice, setStdPrice] = useState(25000);
  const [introPrice, setIntroPrice] = useState(10000);
  const [introLabel, setIntroLabel] = useState('');
  const [introActive, setIntroActive] = useState(false);

  const loadOverview = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getAdminOverview();
      setModules(data.modules);
      setPrompts(data.promptLibrary);
      setPricing(data.pricing);
      setStudents(data.students);
      setPayments(data.payments);

      setStdPrice(data.pricing.standardPriceNgn);
      setIntroPrice(data.pricing.introductoryPriceNgn);
      setIntroLabel(data.pricing.introductoryOfferLabel);
      setIntroActive(data.pricing.introductoryOfferActive);

      if (!selectedModuleId && data.modules[0]) {
        setSelectedModuleId(data.modules[0].id);
        setVidModuleId(data.modules[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admin data.');
    } finally {
      setLoading(false);
    }
  }, [user, selectedModuleId]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-5">
        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto text-[#1D4ED8]">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-display font-bold text-slate-900">Instructor Admin Studio</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {adminClaimed
            ? 'Sign in with your instructor passcode to manage curriculum modules, lessons, YouTube resources, student progress, pricing, and verified payments.'
            : 'No instructor account has been claimed yet. Claim first-run admin ownership to configure your curriculum and enrol your first student at ₦10,000.'}
        </p>
        <button
          type="button"
          onClick={onRequireAdminAuth}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
        >
          {adminClaimed ? 'Sign In as Instructor' : 'Claim Instructor Admin Access'}
        </button>
      </div>
    );
  }

  const activeModule = modules.find((m) => m.id === selectedModuleId) || modules[0];
  const totalLessonCount = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalRevenueNgn = payments.reduce((sum, p) => sum + p.amountNgn, 0);

  const showSuccess = (msg: string) => {
    setNotice(msg);
    setError(null);
    setTimeout(() => setNotice(null), 3500);
  };

  const resetModuleForm = () => {
    setEditingModuleId('');
    setModNumber(modules.length);
    setModCode(`Module ${modules.length}`);
    setModTitle('');
    setModSubtitle('');
    setModDescription('');
    setModObjectivesText('');
  };

  const loadModuleIntoForm = (m: Module) => {
    setEditingModuleId(m.id);
    setModNumber(m.number);
    setModCode(m.code);
    setModTitle(m.title);
    setModSubtitle(m.subtitle);
    setModDescription(m.description);
    setModObjectivesText(m.learningObjectives.join('\n'));
  };

  const handleSaveModule = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.saveModule({
        id: editingModuleId || undefined,
        number: Number(modNumber),
        code: modCode,
        title: modTitle,
        subtitle: modSubtitle,
        description: modDescription,
        learningObjectives: modObjectivesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      await loadOverview();
      onCourseMutated();
      setSelectedModuleId(res.module.id);
      resetModuleForm();
      showSuccess('Module saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save module.');
    }
  };

  const resetLessonForm = () => {
    setEditingLessonId('');
    setLesTitle('');
    setLesDescription('');
    setLesDuration(15);
    setLesIsFree(false);
    setLesStatus('published');
    setLesObjectivesText('');
    setLesSummary('');
    setLesDiagramType('');
    setLesTakeawaysText('');
    setLesUploadedDiagrams([]);
  };

  const loadLessonIntoForm = (l: Lesson) => {
    setEditingLessonId(l.id);
    setLesTitle(l.title);
    setLesDescription(l.description);
    setLesDuration(l.durationMinutes);
    setLesIsFree(l.isFree);
    setLesStatus(l.status);
    setLesObjectivesText(l.learningObjectives.join('\n'));
    setLesSummary(l.content.summary);
    setLesDiagramType(l.content.diagramType || '');
    setLesTakeawaysText((l.content.takeaways || []).join('\n'));
    setLesUploadedDiagrams(l.content.uploadedDiagrams || []);
  };

  const handleUploadDiagramFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setError(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read file.'));
        reader.readAsDataURL(file);
      });
      const res = await api.uploadDiagramImage(dataUrl, diagramCaption || file.name);
      setLesUploadedDiagrams((prev) => [...prev, res.diagram]);
      setDiagramCaption('');
      showSuccess('Diagram image uploaded safely to server.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleSaveLesson = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeModule) return;
    setError(null);
    const existingLesson = activeModule.lessons.find((l) => l.id === editingLessonId);
    try {
      await api.saveLesson(activeModule.id, {
        id: editingLessonId || undefined,
        title: lesTitle,
        description: lesDescription,
        durationMinutes: Number(lesDuration) || 12,
        isFree: lesIsFree,
        status: lesStatus,
        learningObjectives: lesObjectivesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        content: {
          ...(existingLesson?.content || { keyConcepts: [] }),
          summary: lesSummary || lesDescription,
          diagramType: lesDiagramType || undefined,
          uploadedDiagrams: lesUploadedDiagrams,
          takeaways: lesTakeawaysText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      });
      await loadOverview();
      onCourseMutated();
      resetLessonForm();
      showSuccess('Lesson saved and synced to live curriculum.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save lesson.');
    }
  };

  const handleToggleLessonFree = async (modId: string, lesson: Lesson) => {
    try {
      await api.saveLesson(modId, {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        isFree: !lesson.isFree,
      });
      await loadOverview();
      onCourseMutated();
      showSuccess(`Lesson marked as ${!lesson.isFree ? 'Free Preview' : 'Premium Locked'}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update access tier.');
    }
  };

  const handleDeleteLesson = async (modId: string, lessonId: string) => {
    try {
      await api.deleteLesson(modId, lessonId);
      await loadOverview();
      onCourseMutated();
      showSuccess('Lesson deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete lesson.');
    }
  };

  const handleSaveVideo = async (e: FormEvent) => {
    e.preventDefault();
    const targetMod = vidModuleId || activeModule?.id;
    if (!targetMod) return;
    setError(null);
    try {
      await api.saveVideo(targetMod, {
        id: editingVidId || undefined,
        title: vidTitle,
        creator: vidCreator,
        youtubeUrl: vidUrl,
        whatYouWillLearn: vidLearn,
      });
      await loadOverview();
      onCourseMutated();
      setEditingVidId('');
      setVidTitle('');
      setVidCreator('');
      setVidUrl('');
      setVidLearn('');
      showSuccess('Verified YouTube resource saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save YouTube resource.');
    }
  };

  const handleSavePrompt = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await api.savePrompt({
        id: editingPromptId || undefined,
        title: promptTitle,
        tool: promptTool,
        useCase: promptUseCase,
        prompt: promptBody,
      });
      await loadOverview();
      onCourseMutated();
      setEditingPromptId('');
      setPromptTitle('');
      setPromptUseCase('');
      setPromptBody('');
      showSuccess('Prompt template saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save prompt template.');
    }
  };

  const handleManualEnroll = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await api.manualEnrollStudent({
        name: stuName,
        email: stuEmail,
        tempPassword: stuPassword,
        grantPremium: true,
        amountNgn: Number(stuAmount),
        note: stuNote,
      });
      await loadOverview();
      setStuName('');
      setStuEmail('');
      setStuPassword('');
      showSuccess('Student account enrolled with premium access granted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Manual enrolment failed.');
    }
  };

  const handleToggleStudentAccess = async (student: UserProfile, grant: boolean, amountNgn?: number) => {
    setError(null);
    try {
      await api.updateStudentAccess(student.id, {
        grant,
        amountNgn,
        note: grant
          ? amountNgn === 10000
            ? 'First-student founding discount (₦10,000)'
            : `Manual access granted (${formatNaira(amountNgn ?? 25000)})`
          : 'Premium access revoked by instructor',
      });
      await loadOverview();
      showSuccess(grant ? `Granted premium access to ${student.name}.` : `Revoked access for ${student.name}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update student access.');
    }
  };

  const handleSavePricing = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await api.updatePricing({
        standardPriceNgn: Number(stdPrice),
        introductoryPriceNgn: Number(introPrice),
        introductoryOfferLabel: introLabel,
        introductoryOfferActive: introActive,
      });
      await loadOverview();
      onCourseMutated();
      showSuccess('Course pricing configuration updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update pricing.');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">Instructor Administration</p>
          <h1 className="text-3xl font-display font-bold text-slate-900 mt-1">Course Management Studio</h1>
          <p className="text-sm text-slate-600 mt-1">
            Gradually expand lessons, manage YouTube resources and prompts, grant discounted access, and review verified payments.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
          {[
            { id: 'curriculum', label: 'Modules & Lessons', icon: BookOpen },
            { id: 'resources', label: 'YouTube & Prompts', icon: Video },
            { id: 'students', label: 'Students & Access', icon: Users },
            { id: 'payments', label: 'Pricing & Payments', icon: CreditCard },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as AdminTab)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Curriculum</p>
          <p className="text-2xl font-display font-bold text-slate-900 tabular-nums mt-1">
            {modules.length} Modules · {totalLessonCount} Lessons
          </p>
        </div>
        <div className="p-5 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Registered Students</p>
          <p className="text-2xl font-display font-bold text-slate-900 tabular-nums mt-1">
            {students.filter((s) => s.role === 'student').length}
          </p>
        </div>
        <div className="p-5 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Premium Students</p>
          <p className="text-2xl font-display font-bold text-[#047857] tabular-nums mt-1">
            {students.filter((s) => s.role === 'student' && s.hasPremiumAccess).length}
          </p>
        </div>
        <div className="p-5 rounded-xl border border-slate-200 bg-white">
          <p className="text-xs text-slate-500">Recorded Revenue</p>
          <p className="text-2xl font-display font-bold text-slate-900 tabular-nums mt-1">
            {formatNaira(totalRevenueNgn)}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-lg border border-[#BE123C]/25 bg-[#FFF1F2] text-xs text-[#BE123C]">{error}</div>
      )}
      {notice && (
        <div className="p-4 rounded-lg border border-[#047857]/25 bg-[#ECFDF5] text-xs text-[#047857] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notice}</span>
        </div>
      )}
      {loading && <p className="text-xs text-slate-500">Refreshing studio data...</p>}

      {/* TAB 1: MODULES & LESSONS */}
      {tab === 'curriculum' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Module list & Module editor */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">Modules</h2>
                <button
                  type="button"
                  onClick={resetModuleForm}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> New Module
                </button>
              </div>
              <div className="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
                {modules.map((m) => (
                  <div
                    key={m.id}
                    className={`px-5 py-3 flex items-center justify-between gap-2 ${
                      activeModule?.id === m.id ? 'bg-[#EFF6FF]/70' : 'bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedModuleId(m.id);
                        resetLessonForm();
                      }}
                      className="text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-[#1D4ED8]">{m.code}</p>
                      <p className="text-sm font-medium text-slate-900 truncate">{m.title}</p>
                      <p className="text-xs text-slate-500 tabular-nums">{m.lessons.length} lessons</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => loadModuleIntoForm(m)}
                      className="px-2.5 py-1 text-xs text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSaveModule} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3.5">
              <h3 className="text-sm font-semibold text-slate-900">
                {editingModuleId ? 'Edit Module' : 'Create New Module'}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">Order #</label>
                  <input
                    type="number"
                    value={modNumber}
                    onChange={(e) => setModNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">Module Code</label>
                  <input
                    type="text"
                    required
                    value={modCode}
                    onChange={(e) => setModCode(e.target.value)}
                    placeholder="Module 9"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Module Title</label>
                <input
                  type="text"
                  required
                  value={modTitle}
                  onChange={(e) => setModTitle(e.target.value)}
                  placeholder="e.g. Client Freelancing & Pricing"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Subtitle</label>
                <input
                  type="text"
                  value={modSubtitle}
                  onChange={(e) => setModSubtitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={modDescription}
                  onChange={(e) => setModDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Learning Objectives (one per line)</label>
                <textarea
                  rows={3}
                  value={modObjectivesText}
                  onChange={(e) => setModObjectivesText(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                {editingModuleId ? 'Update Module' : 'Create Module'}
              </button>
            </form>
          </div>

          {/* Right: Lessons in selected module + Lesson editor */}
          <div className="lg:col-span-7 space-y-6">
            {activeModule && (
              <>
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">
                      Lessons in {activeModule.code}: {activeModule.title}
                    </h2>
                    <button
                      type="button"
                      onClick={resetLessonForm}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Lesson
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {activeModule.lessons.length === 0 ? (
                      <p className="p-5 text-xs text-slate-500">No lessons in this module yet. Add one below.</p>
                    ) : (
                      activeModule.lessons.map((l) => (
                        <div key={l.id} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-slate-900">{l.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {l.durationMinutes} min · {l.status === 'outline' ? 'Outline' : 'Published'} ·{' '}
                              <span className={l.isFree ? 'text-[#047857] font-medium' : 'text-slate-600'}>
                                {l.isFree ? 'Free Preview' : 'Premium Locked'}
                              </span>
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleLessonFree(activeModule.id, l)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer"
                            >
                              {l.isFree ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                              <span>{l.isFree ? 'Set Premium' : 'Set Free'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => loadLessonIntoForm(l)}
                              className="px-2.5 py-1 text-xs border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLesson(activeModule.id, l.id)}
                              aria-label="Delete lesson"
                              className="p-1.5 text-slate-400 hover:text-[#BE123C] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <form onSubmit={handleSaveLesson} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {editingLessonId ? 'Edit Lesson Content & Assets' : `Add Lesson to ${activeModule.code}`}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs text-slate-600 mb-1">Lesson Title</label>
                      <input
                        type="text"
                        required
                        value={lesTitle}
                        onChange={(e) => setLesTitle(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Duration (mins)</label>
                      <input
                        type="number"
                        min={1}
                        max={180}
                        value={lesDuration}
                        onChange={(e) => setLesDuration(Number(e.target.value))}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Short Description (Shown on Locked Preview)</label>
                    <input
                      type="text"
                      required
                      value={lesDescription}
                      onChange={(e) => setLesDescription(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Access Tier</label>
                      <select
                        value={lesIsFree ? 'free' : 'premium'}
                        onChange={(e) => setLesIsFree(e.target.value === 'free')}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="free">Free Preview</option>
                        <option value="premium">Premium (Server-Locked)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Completion Status</label>
                      <select
                        value={lesStatus}
                        onChange={(e) => setLesStatus(e.target.value as 'published' | 'outline')}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="published">Published Lesson</option>
                        <option value="outline">Curriculum Outline</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Interactive Diagram</label>
                      <select
                        value={lesDiagramType}
                        onChange={(e) => setLesDiagramType(e.target.value as DiagramType | '')}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="">None</option>
                        <option value="browser-server">Browser &amp; Server Cycle</option>
                        <option value="frontend-backend">Frontend vs. Backend</option>
                        <option value="api-lifecycle">API Request &amp; Response</option>
                        <option value="database-relations">Database Tables &amp; Relations</option>
                        <option value="auth-flow">Authentication &amp; Authorisation</option>
                        <option value="dev-lifecycle">Website Development Lifecycle</option>
                        <option value="ai-workflow">AI-Assisted Workflow</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Learning Objectives (one per line)</label>
                    <textarea
                      rows={3}
                      value={lesObjectivesText}
                      onChange={(e) => setLesObjectivesText(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Core Lesson Explanation / Summary</label>
                    <textarea
                      rows={3}
                      value={lesSummary}
                      onChange={(e) => setLesSummary(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Key Takeaways (one per line)</label>
                    <textarea
                      rows={2}
                      value={lesTakeawaysText}
                      onChange={(e) => setLesTakeawaysText(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                    />
                  </div>

                  {/* Upload Image / Diagram to Lesson */}
                  <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <ImagePlus className="w-4 h-4 text-[#1D4ED8]" />
                      <span>Upload Custom Diagram or Screenshot (PNG / JPEG / WebP)</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="text"
                        value={diagramCaption}
                        onChange={(e) => setDiagramCaption(e.target.value)}
                        placeholder="Optional diagram caption"
                        className="flex-1 min-w-[180px] px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                      />
                      <label className="px-3.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer">
                        <span>{uploadingImage ? 'Uploading...' : 'Choose Image'}</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleUploadDiagramFile}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {lesUploadedDiagrams.length > 0 && (
                      <ul className="space-y-1.5 text-xs">
                        {lesUploadedDiagrams.map((d) => (
                          <li key={d.id} className="flex items-center justify-between bg-white px-3 py-1.5 rounded border border-slate-200">
                            <span className="truncate">{d.caption}</span>
                            <button
                              type="button"
                              onClick={() => setLesUploadedDiagrams((prev) => prev.filter((x) => x.id !== d.id))}
                              className="text-[#BE123C] text-[11px] ml-2 cursor-pointer"
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                  >
                    {editingLessonId ? 'Save Lesson Changes' : 'Create Lesson'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: YOUTUBE RESOURCES & PROMPT TEMPLATES */}
      {tab === 'resources' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* YouTube Video Manager */}
          <div className="space-y-6">
            <form onSubmit={handleSaveVideo} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-slate-900">
                {editingVidId ? 'Edit Recommended YouTube Video' : 'Add Verified YouTube Resource'}
              </h2>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Assign to Module</label>
                <select
                  value={vidModuleId}
                  onChange={(e) => setVidModuleId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                >
                  {modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code}: {m.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Video Title</label>
                <input
                  type="text"
                  required
                  value={vidTitle}
                  onChange={(e) => setVidTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">Creator / Channel</label>
                  <input
                    type="text"
                    required
                    value={vidCreator}
                    onChange={(e) => setVidCreator(e.target.value)}
                    placeholder="e.g. freeCodeCamp.org"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">Verified YouTube URL</label>
                  <input
                    type="url"
                    required
                    value={vidUrl}
                    onChange={(e) => setVidUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">What the Student Will Learn</label>
                <textarea
                  rows={2}
                  required
                  value={vidLearn}
                  onChange={(e) => setVidLearn(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
              >
                {editingVidId ? 'Update Video Resource' : 'Add YouTube Video'}
              </button>
            </form>

            <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
              {modules.flatMap((m) =>
                m.videos.map((v) => (
                  <div key={v.id} className="p-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#1D4ED8]">{m.code} · {v.creator}</p>
                      <p className="text-sm font-medium text-slate-900">{v.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{v.youtubeUrl}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setVidModuleId(m.id);
                          setEditingVidId(v.id);
                          setVidTitle(v.title);
                          setVidCreator(v.creator);
                          setVidUrl(v.youtubeUrl);
                          setVidLearn(v.whatYouWillLearn);
                        }}
                        className="px-2.5 py-1 text-xs border border-slate-200 rounded-md cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await api.deleteVideo(m.id, v.id);
                          await loadOverview();
                          onCourseMutated();
                          showSuccess('Video removed.');
                        }}
                        className="p-1.5 text-slate-400 hover:text-[#BE123C] cursor-pointer"
                        aria-label="Delete video"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )),
              )}
            </div>
          </div>

          {/* Prompt Template Library Manager */}
          <div className="space-y-6">
            <form onSubmit={handleSavePrompt} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-slate-900">
                {editingPromptId ? 'Edit Prompt Template' : 'Add Copyable Prompt Template'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">Prompt Title</label>
                  <input
                    type="text"
                    required
                    value={promptTitle}
                    onChange={(e) => setPromptTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">AI Tool</label>
                  <select
                    value={promptTool}
                    onChange={(e) => setPromptTool(e.target.value as PromptTemplate['tool'])}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                  >
                    <option value="ChatGPT">ChatGPT</option>
                    <option value="Claude">Claude</option>
                    <option value="Gemini">Gemini</option>
                    <option value="Google Stitch">Google Stitch</option>
                    <option value="Google AI Studio">Google AI Studio</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Use Case</label>
                <input
                  type="text"
                  required
                  value={promptUseCase}
                  onChange={(e) => setPromptUseCase(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Prompt Body</label>
                <textarea
                  rows={4}
                  required
                  value={promptBody}
                  onChange={(e) => setPromptBody(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                {editingPromptId ? 'Update Prompt Template' : 'Save Prompt Template'}
              </button>
            </form>

            <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
              {prompts.map((p) => (
                <div key={p.id} className="p-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#1D4ED8]">{p.tool}</p>
                    <p className="text-sm font-medium text-slate-900">{p.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{p.useCase}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPromptId(p.id);
                        setPromptTitle(p.title);
                        setPromptTool(p.tool);
                        setPromptUseCase(p.useCase);
                        setPromptBody(p.prompt);
                      }}
                      className="px-2.5 py-1 text-xs border border-slate-200 rounded-md cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await api.deletePrompt(p.id);
                        await loadOverview();
                        onCourseMutated();
                        showSuccess('Prompt template deleted.');
                      }}
                      className="p-1.5 text-slate-400 hover:text-[#BE123C] cursor-pointer"
                      aria-label="Delete prompt"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STUDENTS & MANUAL GRANT (INCLUDING ₦10,000 FIRST STUDENT) */}
      {tab === 'students' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleManualEnroll} className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Manual Enrolment &amp; Discount Grant
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Create or upgrade a student account immediately—ideal for your first student at ₦10,000 or direct bank transfers.
              </p>
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Student Full Name</label>
              <input
                type="text"
                required
                value={stuName}
                onChange={(e) => setStuName(e.target.value)}
                placeholder="e.g. Samuel Balogun"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Student Email</label>
              <input
                type="email"
                required
                value={stuEmail}
                onChange={(e) => setStuEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Initial Password (min 8 chars)</label>
              <input
                type="password"
                required
                minLength={8}
                value={stuPassword}
                onChange={(e) => setStuPassword(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-600 mb-1">Amount Paid (NGN)</label>
                <input
                  type="number"
                  min={0}
                  value={stuAmount}
                  onChange={(e) => setStuAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs font-mono tabular-nums rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">Access Note</label>
                <input
                  type="text"
                  value={stuNote}
                  onChange={(e) => setStuNote(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
            >
              Enrol Student &amp; Grant Full Access ({formatNaira(stuAmount)})
            </button>
          </form>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-900">Student Directory &amp; Progress</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {students.filter((s) => s.role === 'student').length === 0 ? (
                <p className="p-6 text-sm text-slate-500">
                  No students have registered yet. Enrol your first student on the left or wait for students to sign up.
                </p>
              ) : (
                students
                  .filter((s) => s.role === 'student')
                  .map((s) => {
                    const pct =
                      totalLessonCount > 0
                        ? Math.round((s.completedLessonIds.length / totalLessonCount) * 100)
                        : 0;
                    return (
                      <div key={s.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.email}</p>
                          <p className="text-xs text-slate-600 mt-1 tabular-nums">
                            Progress: {s.completedLessonIds.length}/{totalLessonCount} lessons ({pct}%) ·{' '}
                            <span className={s.hasPremiumAccess ? 'text-[#047857] font-semibold' : 'text-slate-500'}>
                              {s.hasPremiumAccess ? 'Premium Active' : 'Free Tier'}
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {s.hasPremiumAccess ? (
                            <button
                              type="button"
                              onClick={() => handleToggleStudentAccess(s, false)}
                              className="px-3 py-1.5 text-xs font-medium text-[#BE123C] border border-[#BE123C]/30 hover:bg-[#FFF1F2] rounded-lg cursor-pointer"
                            >
                              Revoke Access
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleToggleStudentAccess(s, true, 10000)}
                                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer whitespace-nowrap"
                              >
                                Grant ₦10,000 Rate
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleStudentAccess(s, true, pricing?.standardPriceNgn ?? 25000)}
                                className="px-3 py-1.5 text-xs font-medium text-slate-800 border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                              >
                                Grant Standard
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PRICING & VERIFIED PAYMENTS */}
      {tab === 'payments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSavePricing} className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Course Pricing Settings</h2>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Standard Course Fee (NGN)</label>
              <input
                type="number"
                min={0}
                value={stdPrice}
                onChange={(e) => setStdPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">First-Student / Discount Fee (NGN)</label>
              <input
                type="number"
                min={0}
                value={introPrice}
                onChange={(e) => setIntroPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Discount Offer Note</label>
              <input
                type="text"
                value={introLabel}
                onChange={(e) => setIntroLabel(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200"
              />
            </div>
            <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={introActive}
                onChange={(e) => setIntroActive(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Use discounted price ({formatNaira(introPrice)}) on public Paystack checkout</span>
            </label>
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
            >
              Save Pricing Rules
            </button>
          </form>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">Verified Payments &amp; Manual Grants</h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">{payments.length} records</span>
            </div>
            {payments.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">
                No verified payments recorded yet. Paystack transactions and manual access grants appear here automatically.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                      <th className="py-3 px-4">Student</th>
                      <th className="py-3 px-4">Reference</th>
                      <th className="py-3 px-4">Method</th>
                      <th className="py-3 px-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {payments.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 px-4">
                          <p className="font-medium text-slate-900">{p.userName}</p>
                          <p className="text-slate-500">{p.userEmail}</p>
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-700">{p.reference}</td>
                        <td className="py-3 px-4 text-slate-600">
                          {p.provider === 'paystack' ? 'Paystack Verified' : 'Manual Grant'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                          {formatNaira(p.amountNgn)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
