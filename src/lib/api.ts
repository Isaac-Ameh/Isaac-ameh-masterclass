import type {
  CertificateEligibility,
  CertificateRecord,
  Coupon,
  CouponUsageLog,
  CouponValidationResult,
  CoursePricing,
  Lesson,
  LessonPreview,
  Module,
  PaymentRecord,
  PracticalProject,
  PromptTemplate,
  PublicCourseData,
  UploadedDiagram,
  UserProfile,
  VideoResource,
  WorkshopSubmission,
} from '../types/course';

// Auth Bearer token is intentionally stored in memory only (never localStorage or sessionStorage).
let authTokenInMemory: string | null = null;
let authTokenProvider: (() => Promise<string | null>) | null = null;

export function setAuthToken(token: string | null) {
  authTokenInMemory = token;
}

export function setAuthTokenProvider(provider: (() => Promise<string | null>) | null) {
  authTokenProvider = provider;
}

export function getAuthToken(): string | null {
  return authTokenInMemory;
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has('X-Requested-With')) {
    headers.set('X-Requested-With', 'XMLHttpRequest');
  }

  let bearer = authTokenInMemory;
  if (!bearer && authTokenProvider) {
    try {
      bearer = await authTokenProvider();
    } catch {
      bearer = null;
    }
  }

  if (bearer && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${bearer}`);
  }
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { credentials: 'same-origin', ...options, headers });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const msg = typeof json.error === 'string' ? json.error : `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return json as T;
}

export const api = {
  getPublicCourse: () => apiFetch<PublicCourseData>('/api/course/public'),

  getLesson: (lessonId: string) =>
    apiFetch<{ lesson: LessonPreview }>(`/api/lessons/${encodeURIComponent(lessonId)}`),

  getMe: () =>
    apiFetch<{
      user: UserProfile | null;
      adminClaimed: boolean;
      envAdminConfigured: boolean;
      adminEmail: string;
    }>('/api/auth/me'),

  register: (payload: { name: string; email: string; password: string }) =>
    apiFetch<{ user: UserProfile; token: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    apiFetch<{ user: UserProfile; token: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  claimAdmin: (payload: { name: string; email: string; password: string }) =>
    apiFetch<{ user: UserProfile; token: string }>('/api/auth/admin-claim', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  loginAdmin: (payload: { passcode: string; email?: string }) =>
    apiFetch<{ user: UserProfile; token: string }>('/api/auth/admin-login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () => apiFetch<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  toggleLessonProgress: (lessonId: string) =>
    apiFetch<{ user: UserProfile }>('/api/progress/toggle', {
      method: 'POST',
      body: JSON.stringify({ lessonId }),
    }),

  toggleProjectChecklist: (projectId: string, checkIndex: number) =>
    apiFetch<{ user: UserProfile }>('/api/progress/project', {
      method: 'POST',
      body: JSON.stringify({ projectId, checkIndex }),
    }),

  toggleWorkshopStep: (lessonId: string, stepKey: string) =>
    apiFetch<{ user: UserProfile }>('/api/progress/workshop-step', {
      method: 'POST',
      body: JSON.stringify({ lessonId, stepKey }),
    }),

  saveWorkshopSubmission: (lessonId: string, payload: Omit<WorkshopSubmission, 'updatedAt'>) =>
    apiFetch<{ user: UserProfile }>('/api/progress/workshop-submission', {
      method: 'POST',
      body: JSON.stringify({ lessonId, ...payload }),
    }),

  getMyCertificate: () =>
    apiFetch<{ eligibility: CertificateEligibility; certificate: CertificateRecord | null }>(
      '/api/certificates/me',
    ),

  claimMyCertificate: (recipientName?: string) =>
    apiFetch<{ eligibility: CertificateEligibility; certificate: CertificateRecord | null }>(
      '/api/certificates/claim',
      {
        method: 'POST',
        body: JSON.stringify({ recipientName: recipientName || undefined }),
      },
    ),

  verifyCertificate: (code: string) =>
    apiFetch<{ verified: boolean; certificate: CertificateRecord }>(
      `/api/certificates/verify/${encodeURIComponent(code.trim())}`,
    ),

  validateCoupon: (code: string) =>
    apiFetch<{ coupon: CouponValidationResult }>('/api/coupons/validate', {
      method: 'POST',
      body: JSON.stringify({ code }),
    }),

  initializePaystack: (couponCode?: string) =>
    apiFetch<{
      authorizationUrl?: string;
      instantUnlock?: boolean;
      user?: UserProfile;
      payment?: PaymentRecord;
      reference: string;
      amountNgn: number;
      originalAmountNgn: number;
      couponCode?: string;
    }>('/api/payments/initialize', {
      method: 'POST',
      body: JSON.stringify({ couponCode: couponCode || undefined }),
    }),

  verifyPaystack: (reference: string, couponCode?: string) =>
    apiFetch<{ verified: boolean; user: UserProfile; payment: PaymentRecord }>('/api/payments/verify', {
      method: 'POST',
      body: JSON.stringify({ reference, couponCode: couponCode || undefined }),
    }),

  // Admin routes
  getAdminOverview: () =>
    apiFetch<{
      modules: Module[];
      projects: PracticalProject[];
      promptLibrary: PromptTemplate[];
      pricing: CoursePricing;
      coupons: Coupon[];
      couponUsageLogs: CouponUsageLog[];
      students: UserProfile[];
      payments: PaymentRecord[];
      certificates: CertificateRecord[];
    }>('/api/admin/overview'),

  updatePricing: (pricing: Partial<CoursePricing>) =>
    apiFetch<{ pricing: CoursePricing }>('/api/admin/pricing', {
      method: 'PUT',
      body: JSON.stringify(pricing),
    }),

  saveCoupon: (payload: {
    id?: string;
    code: string;
    description: string;
    discountType: Coupon['discountType'];
    value: number;
    maxUses: number;
    expiresAt?: string;
    active: boolean;
  }) =>
    apiFetch<{ coupon: Coupon }>('/api/admin/coupons', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteCoupon: (couponId: string) =>
    apiFetch<{ ok: boolean }>(`/api/admin/coupons/${encodeURIComponent(couponId)}`, {
      method: 'DELETE',
    }),

  lookupYoutubeOembed: (youtubeUrl: string) =>
    apiFetch<{
      videoId: string;
      youtubeUrl: string;
      title: string;
      creator: string;
      verified: boolean;
    }>('/api/admin/youtube-oembed', {
      method: 'POST',
      body: JSON.stringify({ youtubeUrl }),
    }),

  saveModule: (payload: {
    id?: string;
    number: number;
    code: string;
    title: string;
    subtitle: string;
    description: string;
    learningObjectives: string[];
  }) =>
    apiFetch<{ module: Module }>('/api/admin/modules', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteModule: (moduleId: string) =>
    apiFetch<{ ok: boolean }>(`/api/admin/modules/${encodeURIComponent(moduleId)}`, {
      method: 'DELETE',
    }),

  saveLesson: (moduleId: string, payload: Partial<Lesson> & { title: string; description: string }) =>
    apiFetch<{ lesson: Lesson }>(`/api/admin/modules/${encodeURIComponent(moduleId)}/lessons`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteLesson: (moduleId: string, lessonId: string) =>
    apiFetch<{ ok: boolean }>(
      `/api/admin/modules/${encodeURIComponent(moduleId)}/lessons/${encodeURIComponent(lessonId)}`,
      { method: 'DELETE' },
    ),

  saveVideo: (
    moduleId: string,
    payload: {
      id?: string;
      lessonId?: string;
      title: string;
      creator: string;
      youtubeUrl: string;
      whatYouWillLearn: string;
    },
  ) =>
    apiFetch<{ video: VideoResource }>(`/api/admin/modules/${encodeURIComponent(moduleId)}/videos`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteVideo: (moduleId: string, videoId: string) =>
    apiFetch<{ ok: boolean }>(
      `/api/admin/modules/${encodeURIComponent(moduleId)}/videos/${encodeURIComponent(videoId)}`,
      { method: 'DELETE' },
    ),

  savePrompt: (
    payload: Partial<PromptTemplate> & {
      title: string;
      tool: PromptTemplate['tool'];
      useCase: string;
      prompt: string;
    },
  ) =>
    apiFetch<{ prompt: PromptTemplate }>('/api/admin/prompts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deletePrompt: (promptId: string) =>
    apiFetch<{ ok: boolean }>(`/api/admin/prompts/${encodeURIComponent(promptId)}`, {
      method: 'DELETE',
    }),

  uploadDiagramImage: (dataUrl: string, caption: string) =>
    apiFetch<{ diagram: UploadedDiagram }>('/api/admin/upload-image', {
      method: 'POST',
      body: JSON.stringify({ dataUrl, caption }),
    }),

  manualEnrollStudent: (payload: {
    name: string;
    email: string;
    tempPassword: string;
    grantPremium: boolean;
    amountNgn: number;
    note: string;
  }) =>
    apiFetch<{ user: UserProfile; payment?: PaymentRecord }>('/api/admin/students/manual-enroll', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateStudentAccess: (userId: string, payload: { grant: boolean; amountNgn?: number; note?: string }) =>
    apiFetch<{ user: UserProfile; payment?: PaymentRecord }>(
      `/api/admin/students/${encodeURIComponent(userId)}/access`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    ),

  adminIssueCertificate: (payload: { userId: string; portfolioUrl?: string; recipientName?: string }) =>
    apiFetch<{ certificate: CertificateRecord }>('/api/admin/certificates/issue', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  adminSetCertificateStatus: (certificateId: string, payload: { revoked: boolean; revokedReason?: string }) =>
    apiFetch<{ certificate: CertificateRecord }>(
      `/api/admin/certificates/${encodeURIComponent(certificateId)}/status`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    ),
};
