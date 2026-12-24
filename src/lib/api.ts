import type {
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
} from '../types/course';

// Auth Bearer token is intentionally stored in memory only (never localStorage or sessionStorage).
let authTokenInMemory: string | null = null;

export function setAuthToken(token: string | null) {
  authTokenInMemory = token;
}

export function getAuthToken(): string | null {
  return authTokenInMemory;
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (authTokenInMemory) {
    headers.set('Authorization', `Bearer ${authTokenInMemory}`);
  }
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { ...options, headers });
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
    apiFetch<{ user: UserProfile | null; adminClaimed: boolean; envAdminConfigured: boolean }>('/api/auth/me'),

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

  initializePaystack: () =>
    apiFetch<{ authorizationUrl: string; reference: string; amountNgn: number }>('/api/payments/initialize', {
      method: 'POST',
    }),

  verifyPaystack: (reference: string) =>
    apiFetch<{ verified: boolean; user: UserProfile; payment: PaymentRecord }>('/api/payments/verify', {
      method: 'POST',
      body: JSON.stringify({ reference }),
    }),

  // Admin routes
  getAdminOverview: () =>
    apiFetch<{
      modules: Module[];
      projects: PracticalProject[];
      promptLibrary: PromptTemplate[];
      pricing: CoursePricing;
      students: UserProfile[];
      payments: PaymentRecord[];
    }>('/api/admin/overview'),

  updatePricing: (pricing: Partial<CoursePricing>) =>
    apiFetch<{ pricing: CoursePricing }>('/api/admin/pricing', {
      method: 'PUT',
      body: JSON.stringify(pricing),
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
    payload: { id?: string; title: string; creator: string; youtubeUrl: string; whatYouWillLearn: string },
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

  savePrompt: (payload: Partial<PromptTemplate> & { title: string; tool: PromptTemplate['tool']; useCase: string; prompt: string }) =>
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
};
