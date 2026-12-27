import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  Clock,
  Copy,
  CreditCard,
  Database,
  FileText,
  Layers,
  Pencil,
  Plus,
  Tag,
  Trash2,
  Upload,
  Users,
  Video,
} from 'lucide-react';
import { api } from '../lib/api';
import type {
  CertificateRecord,
  Coupon,
  CouponUsageLog,
  CoursePricing,
  Lesson,
  Module,
  PaymentRecord,
  PromptTemplate,
  UserProfile,
} from '../types/course';

interface AdminDashboardViewProps {
  supabaseConfigured: boolean;
  clerkConfigured: boolean;
  paystackConfigured: boolean;
  adminEmail: string;
  onCourseChanged: () => Promise<void>;
}

type AdminTab = 'coupons' | 'curriculum' | 'videos' | 'prompts' | 'students' | 'pricing';

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  supabaseConfigured,
  clerkConfigured,
  paystackConfigured,
  adminEmail,
  onCourseChanged,
}) => {
  const [tab, setTab] = useState<AdminTab>('coupons');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [modules, setModules] = useState<Module[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [couponUsageLogs, setCouponUsageLogs] = useState<CouponUsageLog[]>([]);
  const [prompts, setPrompts] = useState<PromptTemplate[]>([]);
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [pricing, setPricing] = useState<CoursePricing>({
    currency: 'NGN',
    standardPriceNgn: 15000,
    introductoryPriceNgn: 10000,
    introductoryOfferLabel: 'Special Offer',
    introductoryOfferActive: true,
    paystackEnabled: true,
  });

  // Coupon form state
  const [couponForm, setCouponForm] = useState({
    id: '',
    code: '',
    description: '',
    discountType: 'fixed_price' as Coupon['discountType'],
    value: 10000,
    maxUses: 0,
    expiresAt: '',
    active: true,
  });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Module & lesson editor state
  const [selectedModuleId, setSelectedModuleId] = useState('');
  const [modForm, setModForm] = useState({
    id: '',
    number: 9,
    code: 'Module 9',
    title: '',
    subtitle: '',
    description: '',
    objectivesText: '',
  });
  const [lessonForm, setLessonForm] = useState({
    id: '',
    title: '',
    description: '',
    durationMinutes: 15,
    isFree: false,
    summary: '',
    takeawaysText: '',
    uploadedDiagrams: [] as { id: string; url: string; caption: string }[],
  });
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploadingImg, setUploadingImg] = useState(false);

  // Video form + live oEmbed verifier state
  const [videoModuleId, setVideoModuleId] = useState('');
  const [videoForm, setVideoForm] = useState({
    lessonId: '',
    youtubeUrl: '',
    title: '',
    creator: '',
    whatYouWillLearn: '',
  });
  const [verifyingYoutube, setVerifyingYoutube] = useState(false);
  const [youtubeVerified, setYoutubeVerified] = useState(false);

  // Prompt library state
  const [promptForm, setPromptForm] = useState({
    title: '',
    tool: 'Google AI Studio' as PromptTemplate['tool'],
    useCase: '',
    prompt: '',
  });

  // Manual student enrolment state
  const [enrollForm, setEnrollForm] = useState({
    name: '',
    email: '',
    tempPassword: '',
    amountNgn: 10000,
    note: 'First-student founding discount (₦10,000)',
  });

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setError(null);
    setTimeout(() => setNotice(null), 4000);
  };

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getAdminOverview();
      setModules(data.modules);
      setCoupons(data.coupons);
      setCouponUsageLogs(data.couponUsageLogs || []);
      setPrompts(data.promptLibrary);
      setStudents(data.students);
      setPayments(data.payments);
      setCertificates(data.certificates || []);
      setPricing(data.pricing);
      if (data.modules.length > 0) {
        setSelectedModuleId((prev) => prev || data.modules[0].id);
        setVideoModuleId((prev) => prev || data.modules[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Instructor Studio.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  // ---- COUPON HANDLERS ----
  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await api.saveCoupon({
        id: couponForm.id || undefined,
        code: couponForm.code,
        description: couponForm.description,
        discountType: couponForm.discountType,
        value: Number(couponForm.value),
        maxUses: Number(couponForm.maxUses),
        expiresAt: couponForm.expiresAt || undefined,
        active: couponForm.active,
      });
      setCouponForm({
        id: '',
        code: '',
        description: '',
        discountType: 'fixed_price',
        value: 10000,
        maxUses: 0,
        expiresAt: '',
        active: true,
      });
      await loadOverview();
      flashNotice('Coupon saved and active for checkout.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save coupon.');
    }
  };

  const handleToggleCouponActive = async (cpn: Coupon) => {
    try {
      await api.saveCoupon({
        id: cpn.id,
        code: cpn.code,
        description: cpn.description,
        discountType: cpn.discountType,
        value: cpn.value,
        maxUses: cpn.maxUses,
        expiresAt: cpn.expiresAt,
        active: !cpn.active,
      });
      await loadOverview();
      flashNotice(`Coupon ${cpn.code} ${!cpn.active ? 'activated' : 'paused'}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to toggle coupon.');
    }
  };

  const handleDeleteCoupon = async (couponId: string) => {
    try {
      await api.deleteCoupon(couponId);
      await loadOverview();
      flashNotice('Coupon deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete coupon.');
    }
  };

  // ---- YOUTUBE OEMBED HANDLERS ----
  const handleVerifyYoutube = async () => {
    if (!videoForm.youtubeUrl.trim()) return;
    setVerifyingYoutube(true);
    setYoutubeVerified(false);
    setError(null);
    try {
      const res = await api.lookupYoutubeOembed(videoForm.youtubeUrl.trim());
      setVideoForm((prev) => ({
        ...prev,
        youtubeUrl: res.youtubeUrl,
        title: res.title || prev.title,
        creator: res.creator || prev.creator,
      }));
      setYoutubeVerified(true);
      flashNotice(`Verified live on YouTube: "${res.title}" by ${res.creator}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not verify YouTube video.');
    } finally {
      setVerifyingYoutube(false);
    }
  };

  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoModuleId) return;
    setError(null);
    try {
      await api.saveVideo(videoModuleId, {
        lessonId: videoForm.lessonId || undefined,
        youtubeUrl: videoForm.youtubeUrl,
        title: videoForm.title,
        creator: videoForm.creator,
        whatYouWillLearn: videoForm.whatYouWillLearn,
      });
      setVideoForm({ lessonId: '', youtubeUrl: '', title: '', creator: '', whatYouWillLearn: '' });
      setYoutubeVerified(false);
      await loadOverview();
      await onCourseChanged();
      flashNotice('Verified YouTube companion added.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save video.');
    }
  };

  const handleDeleteVideo = async (moduleId: string, videoId: string) => {
    try {
      await api.deleteVideo(moduleId, videoId);
      await loadOverview();
      await onCourseChanged();
      flashNotice('Video removed.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete video.');
    }
  };

  // ---- CURRICULUM HANDLERS ----
  const handleSaveModule = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await api.saveModule({
        id: modForm.id || undefined,
        number: Number(modForm.number),
        code: modForm.code,
        title: modForm.title,
        subtitle: modForm.subtitle,
        description: modForm.description,
        learningObjectives: modForm.objectivesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setModForm({
        id: '',
        number: modules.length + 1,
        code: `Module ${modules.length + 1}`,
        title: '',
        subtitle: '',
        description: '',
        objectivesText: '',
      });
      await loadOverview();
      await onCourseChanged();
      flashNotice('Module saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save module.');
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    setError(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Could not read file.'));
        reader.readAsDataURL(file);
      });
      const res = await api.uploadDiagramImage(dataUrl, uploadCaption || file.name);
      setLessonForm((prev) => ({
        ...prev,
        uploadedDiagrams: [...prev.uploadedDiagrams, res.diagram],
      }));
      setUploadCaption('');
      flashNotice('Diagram uploaded and attached to lesson draft.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedModuleId) return;
    setError(null);
    try {
      await api.saveLesson(selectedModuleId, {
        id: lessonForm.id || undefined,
        title: lessonForm.title,
        description: lessonForm.description,
        durationMinutes: Number(lessonForm.durationMinutes),
        isFree: lessonForm.isFree,
        status: 'published',
        content: {
          summary: lessonForm.summary || lessonForm.description,
          keyConcepts: [],
          uploadedDiagrams: lessonForm.uploadedDiagrams,
          takeaways: lessonForm.takeawaysText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      });
      setLessonForm({
        id: '',
        title: '',
        description: '',
        durationMinutes: 15,
        isFree: false,
        summary: '',
        takeawaysText: '',
        uploadedDiagrams: [],
      });
      await loadOverview();
      await onCourseChanged();
      flashNotice('Lesson published to module.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save lesson.');
    }
  };

  const handleEditLesson = (l: Lesson) => {
    setSelectedModuleId(l.moduleId);
    setLessonForm({
      id: l.id,
      title: l.title,
      description: l.description,
      durationMinutes: l.durationMinutes,
      isFree: l.isFree,
      summary: l.content.summary || '',
      takeawaysText: (l.content.takeaways || []).join('\n'),
      uploadedDiagrams: l.content.uploadedDiagrams || [],
    });
  };

  const handleDeleteLesson = async (moduleId: string, lessonId: string) => {
    try {
      await api.deleteLesson(moduleId, lessonId);
      await loadOverview();
      await onCourseChanged();
      flashNotice('Lesson deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete lesson.');
    }
  };

  // ---- PROMPT & STUDENT & PRICING HANDLERS ----
  const handleSavePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.savePrompt(promptForm);
      setPromptForm({ title: '', tool: 'Google AI Studio', useCase: '', prompt: '' });
      await loadOverview();
      await onCourseChanged();
      flashNotice('Prompt template added.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save prompt.');
    }
  };

  const handleManualEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.manualEnrollStudent({
        ...enrollForm,
        grantPremium: true,
        amountNgn: Number(enrollForm.amountNgn),
      });
      setEnrollForm({
        name: '',
        email: '',
        tempPassword: '',
        amountNgn: 10000,
        note: 'First-student founding discount (₦10,000)',
      });
      await loadOverview();
      flashNotice('Student enrolled with full masterclass access.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to enrol student.');
    }
  };

  const handleToggleStudentAccess = async (student: UserProfile) => {
    try {
      await api.updateStudentAccess(student.id, {
        grant: !student.hasPremiumAccess,
        amountNgn: 10000,
        note: !student.hasPremiumAccess ? 'Manual grant by Isaac Ameh' : 'Access revoked by Isaac Ameh',
      });
      await loadOverview();
      flashNotice(`Updated access for ${student.name}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update student access.');
    }
  };

  const handleSavePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updatePricing(pricing);
      await loadOverview();
      await onCourseChanged();
      flashNotice('Masterclass pricing updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save pricing.');
    }
  };

  const activeModule = modules.find((m) => m.id === selectedModuleId) || modules[0];

  const inputClass =
    'w-full rounded-xl border border-white/15 bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]';

  return (
    <div className="bg-[#07090D] min-h-[calc(100vh-4rem)] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9AE5F]">
              Instructor Studio · Locked to {adminEmail}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-1.5 tracking-tight">
              Isaac Ameh Masterclass Control Center
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'coupons', label: 'Coupons & Usage', icon: Tag },
                { key: 'curriculum', label: 'Modules & Lessons', icon: BookOpen },
                { key: 'videos', label: 'YouTube Verifier', icon: Video },
                { key: 'prompts', label: 'Prompt Library', icon: FileText },
                { key: 'students', label: 'Students & Logins', icon: Users },
                { key: 'pricing', label: 'Pricing & Stack', icon: CreditCard },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    tab === item.key
                      ? 'bg-[#D9AE5F] text-[#07090D]'
                      : 'border border-white/10 bg-[#0D1119] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        {notice && (
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
            {notice}
          </div>
        )}
        {error && (
          <div className="rounded-xl border border-rose-400/35 bg-rose-950/35 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-12 text-center font-mono text-sm text-slate-400">
            Loading instructor data...
          </div>
        ) : (
          <>
            {/* TAB 1: COUPONS ENGINE */}
            {tab === 'coupons' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleSaveCoupon}
                  className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-4 h-fit"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F]">
                      Server-Enforced Discount Engine
                    </p>
                    <h2 className="font-display text-xl font-semibold text-white mt-1">
                      {couponForm.id ? 'Edit Coupon Code' : 'Create Custom Coupon'}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Example: set &ldquo;Fixed Final Price&rdquo; to ₦10,000 with limit 0 (unlimited) until you pause or edit it.
                    </p>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">Coupon Code</label>
                    <input
                      type="text"
                      required
                      value={couponForm.code}
                      onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. JERRYFX"
                      className={`${inputClass} font-mono uppercase`}
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">Description</label>
                    <input
                      type="text"
                      value={couponForm.description}
                      onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })}
                      placeholder="Drops ₦15,000 fee to ₦10,000"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">Discount Type</label>
                      <select
                        value={couponForm.discountType}
                        onChange={(e) =>
                          setCouponForm({
                            ...couponForm,
                            discountType: e.target.value as Coupon['discountType'],
                          })
                        }
                        className={inputClass}
                      >
                        <option value="fixed_price">Fixed Final Price (₦)</option>
                        <option value="fixed_off">Amount Off (₦)</option>
                        <option value="percent_off">Percent Off (%)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                        {couponForm.discountType === 'percent_off' ? 'Percent (%)' : 'Amount (₦)'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        required
                        value={couponForm.value}
                        onChange={(e) => setCouponForm({ ...couponForm, value: Number(e.target.value) })}
                        className={`${inputClass} font-mono tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                        Usage Limit (0 = Unlimited)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={couponForm.maxUses}
                        onChange={(e) => setCouponForm({ ...couponForm, maxUses: Number(e.target.value) })}
                        className={`${inputClass} font-mono tabular-nums`}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                        Expiry Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={couponForm.expiresAt}
                        onChange={(e) => setCouponForm({ ...couponForm, expiresAt: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {couponForm.id ? 'Update Coupon' : 'Create Coupon Code'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-semibold text-white">Active &amp; Scheduled Coupons</h2>
                    <span className="font-mono text-xs tabular-nums text-slate-400">{coupons.length} total</span>
                  </div>

                  {coupons.map((cpn) => {
                    const ruleLabel =
                      cpn.discountType === 'fixed_price'
                        ? `Final price ₦${cpn.value.toLocaleString('en-NG')}`
                        : cpn.discountType === 'fixed_off'
                          ? `₦${cpn.value.toLocaleString('en-NG')} off`
                          : `${cpn.value}% off`;

                    return (
                      <div
                        key={cpn.id}
                        className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-base font-semibold text-[#E8C276]">{cpn.code}</span>
                            <button
                              type="button"
                              onClick={() => {
                                void navigator.clipboard.writeText(cpn.code);
                                setCopiedCode(cpn.code);
                                setTimeout(() => setCopiedCode(null), 1500);
                              }}
                              className="text-slate-400 hover:text-white cursor-pointer"
                              aria-label={`Copy ${cpn.code}`}
                            >
                              {copiedCode === cpn.code ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <span
                              className={`font-mono text-[11px] ${cpn.active ? 'text-emerald-400' : 'text-slate-500'}`}
                            >
                              · {cpn.active ? 'Active' : 'Paused'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300">{cpn.description || ruleLabel}</p>
                          <p className="font-mono text-[11px] tabular-nums text-slate-400">
                            {ruleLabel} · Uses: {cpn.usedCount}/{cpn.maxUses === 0 ? '∞' : cpn.maxUses}
                            {cpn.expiresAt ? ` · Expires ${cpn.expiresAt}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setCouponForm({
                                id: cpn.id,
                                code: cpn.code,
                                description: cpn.description,
                                discountType: cpn.discountType,
                                value: cpn.value,
                                maxUses: cpn.maxUses,
                                expiresAt: cpn.expiresAt || '',
                                active: cpn.active,
                              })
                            }
                            aria-label={`Edit ${cpn.code}`}
                            className="p-2 rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#D9AE5F] hover:text-white cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleCouponActive(cpn)}
                            className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] text-xs text-slate-200 hover:border-[#D9AE5F] cursor-pointer"
                          >
                            {cpn.active ? 'Pause' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCoupon(cpn.id)}
                            aria-label="Delete coupon"
                            className="p-2 rounded-lg border border-rose-400/25 text-rose-300 hover:bg-rose-950/40 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {/* LIVE COUPON USAGE & REDEMPTION AUDIT */}
                  <div className="pt-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F]">
                          Live Checkout &amp; Redemption Telemetry
                        </p>
                        <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                          Who Applied or Redeemed Coupons
                        </h3>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {couponUsageLogs.length} events
                      </span>
                    </div>

                    {couponUsageLogs.length === 0 ? (
                      <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 text-xs text-slate-400 leading-relaxed">
                        No student has applied or redeemed a coupon yet. Whenever a signed-in student enters{' '}
                        <span className="font-mono text-[#E8C276]">JERRYFX</span> at checkout or completes payment, their name, email, status, and timestamp appear here automatically.
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-white/10 bg-[#0D1119] divide-y divide-white/10 overflow-hidden">
                        {couponUsageLogs.map((log) => (
                          <div
                            key={log.id}
                            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-display text-sm font-semibold text-white">
                                  {log.userName}
                                </span>
                                <span className="font-mono text-[11px] font-semibold text-[#E8C276]">
                                  · {log.couponCode}
                                </span>
                                <span
                                  className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                                    log.status === 'redeemed'
                                      ? 'border-emerald-400/35 bg-emerald-950/25 text-emerald-300'
                                      : 'border-[#D9AE5F]/35 bg-[#D9AE5F]/10 text-[#E8C276]'
                                  }`}
                                >
                                  {log.status === 'redeemed' ? 'Paid & Redeemed' : 'Applied at Checkout'}
                                </span>
                              </div>
                              <p className="font-mono text-xs text-slate-400 truncate">{log.userEmail}</p>
                            </div>
                            <div className="sm:text-right shrink-0">
                              <p className="font-mono text-xs tabular-nums text-white font-semibold">
                                <span className="text-slate-500 line-through mr-1.5">
                                  ₦{log.originalPriceNgn.toLocaleString('en-NG')}
                                </span>
                                → ₦{log.finalPriceNgn.toLocaleString('en-NG')}
                              </p>
                              <p className="font-mono text-[10px] tabular-nums text-slate-400 mt-0.5">
                                {new Date(log.createdAt).toLocaleString('en-NG', {
                                  dateStyle: 'medium',
                                  timeStyle: 'short',
                                })}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: LIVE YOUTUBE OEMBED VERIFIER */}
            {tab === 'videos' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleSaveVideo}
                  className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-4 h-fit"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F]">
                      Zero Broken Links · Live oEmbed Check
                    </p>
                    <h2 className="font-display text-xl font-semibold text-white mt-1">
                      Verify &amp; Attach YouTube Companion
                    </h2>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">Target Module</label>
                    <select
                      value={videoModuleId}
                      onChange={(e) => {
                        setVideoModuleId(e.target.value);
                        setVideoForm((prev) => ({ ...prev, lessonId: '' }));
                      }}
                      className={inputClass}
                    >
                      {modules.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.code}: {m.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                      Target Lesson (Recommended)
                    </label>
                    <select
                      value={videoForm.lessonId}
                      onChange={(e) => setVideoForm({ ...videoForm, lessonId: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">All lessons in this module</option>
                      {(modules.find((m) => m.id === videoModuleId)?.lessons || []).map((les) => (
                        <option key={les.id} value={les.id}>
                          {les.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">YouTube URL</label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        required
                        value={videoForm.youtubeUrl}
                        onChange={(e) => {
                          setVideoForm({ ...videoForm, youtubeUrl: e.target.value });
                          setYoutubeVerified(false);
                        }}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className={inputClass}
                      />
                      <button
                        type="button"
                        disabled={verifyingYoutube || !videoForm.youtubeUrl.trim()}
                        onClick={handleVerifyYoutube}
                        className="px-3.5 py-2 rounded-xl border border-[#D9AE5F]/50 bg-[#D9AE5F]/15 text-[#E8C276] text-xs font-semibold shrink-0 cursor-pointer hover:bg-[#D9AE5F]/25 disabled:opacity-50"
                      >
                        {verifyingYoutube ? 'Checking...' : 'Verify & Auto-Fill'}
                      </button>
                    </div>
                    {youtubeVerified && (
                      <p className="text-xs text-emerald-400 mt-1.5 inline-flex items-center gap-1">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        Confirmed live &amp; embeddable on YouTube
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">Video Title</label>
                    <input
                      type="text"
                      required
                      value={videoForm.title}
                      onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">Channel / Creator</label>
                    <input
                      type="text"
                      required
                      value={videoForm.creator}
                      onChange={(e) => setVideoForm({ ...videoForm, creator: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                      What Students Will Learn
                    </label>
                    <textarea
                      rows={3}
                      value={videoForm.whatYouWillLearn}
                      onChange={(e) => setVideoForm({ ...videoForm, whatYouWillLearn: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3 cursor-pointer"
                  >
                    Save Verified Video to Module
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-white">Verified Videos Across Modules</h2>
                  {modules.map((mod) => (
                    <div key={mod.id} className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 space-y-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#E8C276]">
                        {mod.code} · {mod.title} ({mod.videos.length})
                      </p>
                      {mod.videos.length === 0 ? (
                        <p className="text-xs text-slate-500">No videos attached yet.</p>
                      ) : (
                        <div className="space-y-2">
                          {mod.videos.map((v) => {
                            const matchedLesson = mod.lessons.find((l) => l.id === v.lessonId);
                            return (
                              <div
                                key={v.id}
                                className="rounded-xl border border-white/10 bg-[#080B10] px-4 py-3 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-white truncate">{v.title}</p>
                                  <p className="font-mono text-[11px] text-slate-400 truncate">
                                    {v.creator} · {v.videoId}
                                    {matchedLesson ? ` · Lesson: ${matchedLesson.title}` : ' · All module lessons'}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteVideo(mod.id, v.id)}
                                  className="p-2 rounded-lg text-rose-300 hover:bg-rose-950/40 cursor-pointer shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: CURRICULUM (MODULES, LESSONS, DIAGRAM UPLOADS) */}
            {tab === 'curriculum' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-6">
                  <form onSubmit={handleSaveLesson} className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-4">
                    <h2 className="font-display text-xl font-semibold text-white">
                      {lessonForm.id ? 'Edit Lesson' : 'Add Lesson to Module'}
                    </h2>

                    <select
                      value={selectedModuleId}
                      onChange={(e) => setSelectedModuleId(e.target.value)}
                      className={inputClass}
                    >
                      {modules.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.code}: {m.title}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      required
                      placeholder="Lesson title"
                      value={lessonForm.title}
                      onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      required
                      placeholder="Short plain-English description"
                      value={lessonForm.description}
                      onChange={(e) => setLessonForm({ ...lessonForm, description: e.target.value })}
                      className={inputClass}
                    />
                    <textarea
                      rows={3}
                      placeholder="Detailed lesson summary..."
                      value={lessonForm.summary}
                      onChange={(e) => setLessonForm({ ...lessonForm, summary: e.target.value })}
                      className={inputClass}
                    />
                    <textarea
                      rows={2}
                      placeholder="Key takeaways (one per line)"
                      value={lessonForm.takeawaysText}
                      onChange={(e) => setLessonForm({ ...lessonForm, takeawaysText: e.target.value })}
                      className={inputClass}
                    />

                    <div className="flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={lessonForm.isFree}
                          onChange={(e) => setLessonForm({ ...lessonForm, isFree: e.target.checked })}
                        />
                        Free after sign-in
                      </label>
                      <input
                        type="number"
                        min={3}
                        max={120}
                        value={lessonForm.durationMinutes}
                        onChange={(e) => setLessonForm({ ...lessonForm, durationMinutes: Number(e.target.value) })}
                        className="w-24 rounded-lg border border-white/15 bg-[#07090D] px-2.5 py-1.5 font-mono text-xs text-white"
                      />
                    </div>

                    {/* Secure Image Upload */}
                    <div className="rounded-xl border border-white/10 bg-[#080B10] p-3.5 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#D9AE5F] flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        Attach Visual Diagram (PNG/JPG/WebP)
                      </p>
                      <input
                        type="text"
                        placeholder="Diagram caption"
                        value={uploadCaption}
                        onChange={(e) => setUploadCaption(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#0D1119] px-3 py-1.5 text-xs text-white"
                      />
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        disabled={uploadingImg}
                        onChange={handleUploadImage}
                        className="text-xs text-slate-400"
                      />
                      {lessonForm.uploadedDiagrams.length > 0 && (
                        <p className="text-[11px] text-emerald-400">
                          {lessonForm.uploadedDiagrams.length} diagram(s) attached
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3 cursor-pointer"
                    >
                      {lessonForm.id ? 'Save Lesson Changes' : 'Publish Lesson'}
                    </button>
                  </form>

                  <form onSubmit={handleSaveModule} className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-3">
                    <h3 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#D9AE5F]" />
                      Add New Module
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Code (e.g. Module 9)"
                        value={modForm.code}
                        onChange={(e) => setModForm({ ...modForm, code: e.target.value })}
                        className={inputClass}
                      />
                      <input
                        type="number"
                        value={modForm.number}
                        onChange={(e) => setModForm({ ...modForm, number: Number(e.target.value) })}
                        className={inputClass}
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Module title"
                      value={modForm.title}
                      onChange={(e) => setModForm({ ...modForm, title: e.target.value })}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Subtitle"
                      value={modForm.subtitle}
                      onChange={(e) => setModForm({ ...modForm, subtitle: e.target.value })}
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl border border-[#D9AE5F]/50 bg-[#D9AE5F]/10 hover:bg-[#D9AE5F]/20 text-[#E8C276] font-semibold text-xs py-2.5 cursor-pointer"
                    >
                      Create Module
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-white">
                    {activeModule ? `${activeModule.code}: ${activeModule.title}` : 'Select a Module'}
                  </h2>
                  {activeModule?.lessons.map((l) => (
                    <div
                      key={l.id}
                      className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="font-mono text-[11px] text-[#E8C276]">
                          {l.isFree ? 'Free After Sign-In' : 'Premium'} · {l.durationMinutes} min
                        </p>
                        <h3 className="font-display text-base font-semibold text-white">{l.title}</h3>
                        <p className="text-xs text-slate-400">{l.description}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditLesson(l)}
                          className="px-3 py-1.5 rounded-lg border border-white/15 text-xs text-slate-200 hover:border-[#D9AE5F] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLesson(activeModule.id, l.id)}
                          className="p-2 rounded-lg text-rose-300 hover:bg-rose-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: PROMPT LIBRARY */}
            {tab === 'prompts' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleSavePrompt}
                  className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-4 h-fit"
                >
                  <h2 className="font-display text-xl font-semibold text-white">Add Prompt Template</h2>
                  <input
                    type="text"
                    required
                    placeholder="Template title"
                    value={promptForm.title}
                    onChange={(e) => setPromptForm({ ...promptForm, title: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    value={promptForm.tool}
                    onChange={(e) => setPromptForm({ ...promptForm, tool: e.target.value as PromptTemplate['tool'] })}
                    className={inputClass}
                  >
                    <option value="ChatGPT">ChatGPT</option>
                    <option value="Claude">Claude</option>
                    <option value="Gemini">Gemini</option>
                    <option value="Google Stitch">Google Stitch</option>
                    <option value="Google AI Studio">Google AI Studio</option>
                  </select>
                  <input
                    type="text"
                    placeholder="When to use it"
                    value={promptForm.useCase}
                    onChange={(e) => setPromptForm({ ...promptForm, useCase: e.target.value })}
                    className={inputClass}
                  />
                  <textarea
                    rows={5}
                    required
                    placeholder="Full copyable prompt..."
                    value={promptForm.prompt}
                    onChange={(e) => setPromptForm({ ...promptForm, prompt: e.target.value })}
                    className={`${inputClass} font-mono text-xs`}
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3 cursor-pointer"
                  >
                    Save Prompt Template
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {prompts.map((pt) => (
                    <div key={pt.id} className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-mono text-[11px] text-[#E8C276]">{pt.tool}</p>
                          <h3 className="font-display text-base font-semibold text-white">{pt.title}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deletePrompt(pt.id);
                            await loadOverview();
                            await onCourseChanged();
                          }}
                          className="p-2 rounded-lg text-rose-300 hover:bg-rose-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-mono text-xs text-slate-300 bg-[#07090D] p-3 rounded-lg whitespace-pre-wrap">
                        {pt.prompt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: STUDENTS & MANUAL ENROLMENT */}
            {tab === 'students' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleManualEnroll}
                  className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-4 h-fit"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9AE5F]">
                      Direct Bank Transfer / Founding Access
                    </p>
                    <h2 className="font-display text-xl font-semibold text-white mt-1">
                      Manually Enrol a Student
                    </h2>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Student full name"
                    value={enrollForm.name}
                    onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="email"
                    required
                    placeholder="student@email.com"
                    value={enrollForm.email}
                    onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="password"
                    required
                    minLength={8}
                    placeholder="Temporary password (min 8 chars)"
                    value={enrollForm.tempPassword}
                    onChange={(e) => setEnrollForm({ ...enrollForm, tempPassword: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="number"
                    min={0}
                    value={enrollForm.amountNgn}
                    onChange={(e) => setEnrollForm({ ...enrollForm, amountNgn: Number(e.target.value) })}
                    className={`${inputClass} font-mono tabular-nums`}
                  />
                  <input
                    type="text"
                    value={enrollForm.note}
                    onChange={(e) => setEnrollForm({ ...enrollForm, note: e.target.value })}
                    className={inputClass}
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3 cursor-pointer"
                  >
                    Create Account &amp; Grant Full Access
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-semibold text-white">
                      Signed-In Students &amp; Coupon Activity ({students.filter((s) => s.role !== 'admin').length})
                    </h2>
                    <span className="font-mono text-[11px] text-slate-400">Sorted by latest login</span>
                  </div>

                  {students.filter((s) => s.role !== 'admin').length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-6 text-sm text-slate-400">
                      No students have signed in yet. Once students create accounts or sign in, their login history and coupon usage appear here.
                    </div>
                  ) : (
                    students
                      .filter((s) => s.role !== 'admin')
                      .slice()
                      .sort(
                        (a, b) =>
                          new Date(b.lastLoginAt || b.createdAt).getTime() -
                          new Date(a.lastLoginAt || a.createdAt).getTime(),
                      )
                      .map((st) => {
                        const studentLogs = couponUsageLogs.filter((l) => l.userId === st.id);
                        const studentCouponCodes = Array.from(
                          new Set([
                            ...studentLogs.map((l) => `${l.couponCode} (${l.status})`),
                            ...payments
                              .filter((p) => p.userId === st.id && p.couponCode)
                              .map((p) => `${p.couponCode} (redeemed)`),
                          ]),
                        );
                        const lastSeen = st.lastLoginAt || st.createdAt;
                        const studentCert = certificates.find((c) => c.userId === st.id);

                        return (
                          <div
                            key={st.id}
                            className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                          >
                            <div className="space-y-1.5 min-w-0">
                              <p className="font-display text-base font-semibold text-white">{st.name}</p>
                              <p className="font-mono text-xs text-slate-400 break-all">
                                {st.email} · {st.completedLessonIds.length} lessons completed
                              </p>
                              <p className="font-mono text-[11px] tabular-nums text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-[#D9AE5F]" />
                                  Last sign-in:{' '}
                                  {new Date(lastSeen).toLocaleString('en-NG', {
                                    dateStyle: 'medium',
                                    timeStyle: 'short',
                                  })}
                                </span>
                                <span>·</span>
                                <span>{st.loginCount ?? 1} sign-in{(st.loginCount ?? 1) === 1 ? '' : 's'}</span>
                              </p>
                              <p className="font-mono text-[11px] text-[#E8C276]">
                                {st.hasPremiumAccess
                                  ? `Premium · ${st.accessNote || st.accessSource}`
                                  : 'Free Foundation Tier'}
                              </p>
                              {studentCouponCodes.length > 0 && (
                                <p className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
                                  <Tag className="w-3 h-3 shrink-0" />
                                  Coupons used: {studentCouponCodes.join(', ')}
                                </p>
                              )}
                              {studentCert && (
                                <p className="font-mono text-[11px] text-emerald-300 flex flex-wrap items-center gap-1.5">
                                  <Award className="w-3.5 h-3.5 text-[#D9AE5F] shrink-0" />
                                  <span>
                                    Certificate {studentCert.certificateCode}{' '}
                                    {studentCert.revoked ? '(Revoked)' : '(Active)'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const url = `${window.location.origin}/verify/${studentCert.certificateCode}`;
                                      navigator.clipboard?.writeText(url).catch(() => {});
                                      flashNotice(`Copied verify link for ${studentCert.certificateCode}`);
                                    }}
                                    className="underline text-[#E8C276] hover:text-white cursor-pointer ml-1"
                                  >
                                    Copy verify link
                                  </button>
                                </p>
                              )}
                            </div>
                            <div className="flex flex-col sm:items-end gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleToggleStudentAccess(st)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shrink-0 ${
                                  st.hasPremiumAccess
                                    ? 'border border-rose-400/35 text-rose-300 hover:bg-rose-950/40'
                                    : 'bg-[#D9AE5F] text-[#07090D] hover:bg-[#E8C276]'
                                }`}
                              >
                                {st.hasPremiumAccess ? 'Revoke Access' : 'Grant Premium'}
                              </button>
                              {studentCert ? (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await api.adminSetCertificateStatus(studentCert.id, {
                                      revoked: !studentCert.revoked,
                                    });
                                    await loadOverview();
                                    flashNotice(
                                      studentCert.revoked
                                        ? `Certificate ${studentCert.certificateCode} restored.`
                                        : `Certificate ${studentCert.certificateCode} revoked.`,
                                    );
                                  }}
                                  className="px-3 py-1.5 rounded-lg border border-white/15 text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer"
                                >
                                  {studentCert.revoked ? 'Restore Certificate' : 'Revoke Certificate'}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    const res = await api.adminIssueCertificate({ userId: st.id });
                                    await loadOverview();
                                    flashNotice(
                                      `Certificate ${res.certificate.certificateCode} issued to ${st.name}.`,
                                    );
                                  }}
                                  className="px-3 py-1.5 rounded-lg border border-[#D9AE5F]/40 text-[11px] font-medium text-[#E8C276] hover:bg-[#D9AE5F]/15 cursor-pointer"
                                >
                                  Issue Certificate
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                  )}
                </div>
              </div>
            )}

            {/* TAB 6: PRICING, PAYMENTS & SUPABASE/CLERK STACK */}
            {tab === 'pricing' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleSavePricing}
                  className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1119] p-6 space-y-4 h-fit"
                >
                  <h2 className="font-display text-xl font-semibold text-white">Masterclass Pricing (NGN)</h2>
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                      Standard Price (₦)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={pricing.standardPriceNgn}
                      onChange={(e) => setPricing({ ...pricing, standardPriceNgn: Number(e.target.value) })}
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase text-slate-400 mb-1">
                      Global Promo Price (₦)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={pricing.introductoryPriceNgn}
                      onChange={(e) => setPricing({ ...pricing, introductoryPriceNgn: Number(e.target.value) })}
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pricing.introductoryOfferActive}
                      onChange={(e) => setPricing({ ...pricing, introductoryOfferActive: e.target.checked })}
                    />
                    Show standard ₦{pricing.standardPriceNgn.toLocaleString('en-NG')} crossed out and charge ₦{pricing.introductoryPriceNgn.toLocaleString('en-NG')} globally
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm py-3 cursor-pointer"
                  >
                    Save Pricing Settings
                  </button>

                  {/* Supabase + Clerk + Paystack Readiness */}
                  <div className="pt-5 border-t border-white/10 space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#D9AE5F] flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5" />
                      Production Integrations
                    </p>
                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Paystack Server Key</span>
                        <span className={paystackConfigured ? 'text-emerald-400' : 'text-amber-300'}>
                          {paystackConfigured ? 'Connected' : 'Add PAYSTACK_SECRET_KEY'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Supabase Mirror</span>
                        <span className={supabaseConfigured ? 'text-emerald-400' : 'text-slate-400'}>
                          {supabaseConfigured ? 'Connected' : 'Run /supabase/schema.sql'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Clerk Auth Keys</span>
                        <span className={clerkConfigured ? 'text-emerald-400' : 'text-slate-400'}>
                          {clerkConfigured ? 'Connected' : 'Optional env ready'}
                        </span>
                      </div>
                    </div>
                  </div>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-white">
                    Verified Payments &amp; Coupon Redemptions ({payments.length})
                  </h2>
                  {payments.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-8 text-sm text-slate-400">
                      No payments recorded yet. Verified Paystack checkouts and manual enrolments appear here.
                    </div>
                  ) : (
                    payments.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-display text-base font-semibold text-white">{p.userName}</p>
                          <p className="font-mono text-xs text-slate-400">
                            {p.userEmail} · {p.reference}
                          </p>
                          <p className="text-xs text-[#E8C276] mt-1">
                            {p.note || p.provider}
                            {p.couponCode ? ` · Coupon: ${p.couponCode}` : ''}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-display text-lg font-semibold tabular-nums text-emerald-400">
                            ₦{p.amountNgn.toLocaleString('en-NG')}
                          </p>
                          <p className="font-mono text-[10px] uppercase text-slate-500">{p.status}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
