import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  DEFAULT_PRICING,
  INITIAL_MODULES,
  INITIAL_PROJECTS,
  INITIAL_PROMPT_LIBRARY,
} from '../src/data/courseSeed.ts';
import type {
  CoursePricing,
  Lesson,
  LessonPreview,
  Module,
  PaymentRecord,
  PracticalProject,
  PromptTemplate,
  PublicCourseData,
  PublicModule,
  UserProfile,
} from '../src/types/course.ts';

export interface StoredUser extends UserProfile {
  passwordHash: string;
  passwordSalt: string;
}

export interface SessionRecord {
  tokenHash: string;
  userId: string;
  role: 'student' | 'admin';
  createdAt: number;
  expiresAt: number;
}

interface PersistedState {
  courseTitle: string;
  courseSubtitle: string;
  pricing: CoursePricing;
  modules: Module[];
  projects: PracticalProject[];
  promptLibrary: PromptTemplate[];
  users: StoredUser[];
  payments: PaymentRecord[];
  claimedAdminHash?: string;
  claimedAdminSalt?: string;
  claimedAdminEmail?: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_FILE = path.join(DATA_DIR, 'academy-store.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { hash: derived, salt: actualSalt };
}

export function verifyPassword(password: string, expectedHash: string, salt: string): boolean {
  const { hash } = hashPassword(password, salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(expectedHash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function extractYoutubeId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[1])) {
        return parts[1];
      }
      return null;
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
      return null;
    }
    return null;
  } catch {
    return null;
  }
}

class AcademyStore {
  private state: PersistedState;
  private sessions: Map<string, SessionRecord> = new Map();

  constructor() {
    ensureDirs();
    this.state = this.loadState();
  }

  private createDefaultState(): PersistedState {
    return {
      courseTitle: 'Building Professional Websites with AI',
      courseSubtitle:
        'Master website architecture, visual design with Google Stitch, structured building in Google AI Studio, and real backend deployment—without memorising code syntax.',
      pricing: { ...DEFAULT_PRICING },
      modules: structuredClone(INITIAL_MODULES),
      projects: structuredClone(INITIAL_PROJECTS),
      promptLibrary: structuredClone(INITIAL_PROMPT_LIBRARY),
      users: [],
      payments: [],
    };
  }

  private loadState(): PersistedState {
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        const parsed = JSON.parse(raw) as PersistedState;
        if (parsed && Array.isArray(parsed.modules) && parsed.pricing) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Failed to read academy store, re-initializing defaults:', err);
    }
    const fresh = this.createDefaultState();
    this.saveState(fresh);
    return fresh;
  }

  private saveState(nextState?: PersistedState) {
    if (nextState) {
      this.state = nextState;
    }
    ensureDirs();
    const tmpFile = `${STORE_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(this.state, null, 2), 'utf-8');
    fs.renameSync(tmpFile, STORE_FILE);
  }

  public isAdminConfigured(): boolean {
    const envPass = (process.env.ADMIN_PASSCODE || '').trim();
    return envPass.length > 0 || Boolean(this.state.claimedAdminHash);
  }

  public isEnvAdminConfigured(): boolean {
    return (process.env.ADMIN_PASSCODE || '').trim().length > 0;
  }

  public claimFirstAdmin(email: string, name: string, password: string): { user: UserProfile; token: string } {
    if (this.isAdminConfigured()) {
      throw new Error('Admin access has already been configured.');
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim() || 'Course Instructor';
    const { hash, salt } = hashPassword(password);

    this.state.claimedAdminHash = hash;
    this.state.claimedAdminSalt = salt;
    this.state.claimedAdminEmail = cleanEmail;

    let adminUser = this.state.users.find((u) => u.email === cleanEmail);
    if (!adminUser) {
      adminUser = {
        id: `usr_admin_${crypto.randomUUID().slice(0, 8)}`,
        name: cleanName,
        email: cleanEmail,
        role: 'admin',
        hasPremiumAccess: true,
        accessSource: 'manual_grant',
        accessNote: 'Course Instructor',
        completedLessonIds: [],
        projectChecklistProgress: {},
        createdAt: new Date().toISOString(),
        passwordHash: hash,
        passwordSalt: salt,
      };
      this.state.users.push(adminUser);
    } else {
      adminUser.role = 'admin';
      adminUser.hasPremiumAccess = true;
      adminUser.passwordHash = hash;
      adminUser.passwordSalt = salt;
    }

    this.saveState();
    const token = this.createSession(adminUser.id, 'admin');
    return { user: this.toPublicUser(adminUser), token };
  }

  public loginAdmin(passcode: string, emailInput?: string): { user: UserProfile; token: string } | null {
    const envPass = (process.env.ADMIN_PASSCODE || '').trim();
    let valid = false;

    if (envPass.length > 0) {
      const a = Buffer.from(passcode);
      const b = Buffer.from(envPass);
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (this.state.claimedAdminHash && this.state.claimedAdminSalt) {
      valid = verifyPassword(passcode, this.state.claimedAdminHash, this.state.claimedAdminSalt);
    }

    if (!valid) return null;

    const targetEmail = (emailInput || this.state.claimedAdminEmail || 'instructor@blueprintacademy.local')
      .trim()
      .toLowerCase();
    let adminUser = this.state.users.find((u) => u.role === 'admin');
    if (!adminUser) {
      const { hash, salt } = hashPassword(crypto.randomBytes(24).toString('hex'));
      adminUser = {
        id: `usr_admin_${crypto.randomUUID().slice(0, 8)}`,
        name: 'Course Instructor',
        email: targetEmail,
        role: 'admin',
        hasPremiumAccess: true,
        accessSource: 'manual_grant',
        accessNote: 'Course Instructor',
        completedLessonIds: [],
        projectChecklistProgress: {},
        createdAt: new Date().toISOString(),
        passwordHash: hash,
        passwordSalt: salt,
      };
      this.state.users.push(adminUser);
      this.saveState();
    }

    const token = this.createSession(adminUser.id, 'admin');
    return { user: this.toPublicUser(adminUser), token };
  }

  public registerStudent(name: string, email: string, password: string): { user: UserProfile; token: string } {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (this.state.users.some((u) => u.email === cleanEmail)) {
      throw new Error('An account with this email already exists.');
    }
    const { hash, salt } = hashPassword(password);
    const user: StoredUser = {
      id: `usr_${crypto.randomUUID().slice(0, 10)}`,
      name: cleanName,
      email: cleanEmail,
      role: 'student',
      hasPremiumAccess: false,
      accessSource: 'free',
      completedLessonIds: [],
      projectChecklistProgress: {},
      createdAt: new Date().toISOString(),
      passwordHash: hash,
      passwordSalt: salt,
    };
    this.state.users.push(user);
    this.saveState();
    const token = this.createSession(user.id, 'student');
    return { user: this.toPublicUser(user), token };
  }

  public loginStudent(email: string, password: string): { user: UserProfile; token: string } | null {
    const cleanEmail = email.trim().toLowerCase();
    const user = this.state.users.find((u) => u.email === cleanEmail);
    if (!user) return null;
    if (!verifyPassword(password, user.passwordHash, user.passwordSalt)) {
      return null;
    }
    const token = this.createSession(user.id, user.role);
    return { user: this.toPublicUser(user), token };
  }

  public createSession(userId: string, role: 'student' | 'admin'): string {
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashToken(rawToken);
    const now = Date.now();
    this.sessions.set(tokenHash, {
      tokenHash,
      userId,
      role,
      createdAt: now,
      expiresAt: now + 1000 * 60 * 60 * 24 * 7,
    });
    return rawToken;
  }

  public getUserByToken(rawToken: string | null): UserProfile | null {
    if (!rawToken) return null;
    const session = this.sessions.get(hashToken(rawToken));
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
      this.sessions.delete(session.tokenHash);
      return null;
    }
    const user = this.state.users.find((u) => u.id === session.userId);
    if (!user) return null;
    return this.toPublicUser(user);
  }

  public revokeSession(rawToken: string | null) {
    if (!rawToken) return;
    this.sessions.delete(hashToken(rawToken));
  }

  private toPublicUser(u: StoredUser): UserProfile {
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      hasPremiumAccess: u.hasPremiumAccess || u.role === 'admin',
      accessSource: u.accessSource,
      accessNote: u.accessNote,
      completedLessonIds: [...u.completedLessonIds],
      projectChecklistProgress: { ...u.projectChecklistProgress },
      lastLessonId: u.lastLessonId,
      createdAt: u.createdAt,
    };
  }

  // Strictly enforces premium content gating on the server
  public getPublicCourseData(user: UserProfile | null): PublicCourseData {
    const canViewPremium = Boolean(user && (user.hasPremiumAccess || user.role === 'admin'));

    const publicModules: PublicModule[] = this.state.modules
      .slice()
      .sort((a, b) => a.number - b.number)
      .map((mod) => ({
        id: mod.id,
        number: mod.number,
        code: mod.code,
        title: mod.title,
        subtitle: mod.subtitle,
        description: mod.description,
        learningObjectives: [...mod.learningObjectives],
        videos: mod.videos.map((v) => ({ ...v })),
        lessons: mod.lessons
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((lesson): LessonPreview => {
            const unlocked = lesson.isFree || canViewPremium;
            return {
              id: lesson.id,
              moduleId: lesson.moduleId,
              order: lesson.order,
              title: lesson.title,
              description: lesson.description,
              durationMinutes: lesson.durationMinutes,
              isFree: lesson.isFree,
              status: lesson.status,
              learningObjectives: [...lesson.learningObjectives],
              locked: !unlocked,
              ...(unlocked ? { content: structuredClone(lesson.content) } : {}),
            };
          }),
      }));

    return {
      courseTitle: this.state.courseTitle,
      courseSubtitle: this.state.courseSubtitle,
      pricing: { ...this.state.pricing },
      modules: publicModules,
      projects: structuredClone(this.state.projects),
      promptLibrary: structuredClone(this.state.promptLibrary),
      paystackConfigured: Boolean((process.env.PAYSTACK_SECRET_KEY || '').trim()),
      adminClaimed: this.isAdminConfigured(),
    };
  }

  public getLessonForUser(lessonId: string, user: UserProfile | null): LessonPreview | null {
    const canViewPremium = Boolean(user && (user.hasPremiumAccess || user.role === 'admin'));
    for (const mod of this.state.modules) {
      const lesson = mod.lessons.find((l) => l.id === lessonId);
      if (lesson) {
        const unlocked = lesson.isFree || canViewPremium;
        return {
          id: lesson.id,
          moduleId: lesson.moduleId,
          order: lesson.order,
          title: lesson.title,
          description: lesson.description,
          durationMinutes: lesson.durationMinutes,
          isFree: lesson.isFree,
          status: lesson.status,
          learningObjectives: [...lesson.learningObjectives],
          locked: !unlocked,
          ...(unlocked ? { content: structuredClone(lesson.content) } : {}),
        };
      }
    }
    return null;
  }

  public toggleLessonProgress(userId: string, lessonId: string): UserProfile | null {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return null;
    const lesson = this.findLessonRaw(lessonId);
    if (!lesson) return null;
    if (!lesson.isFree && !user.hasPremiumAccess && user.role !== 'admin') {
      throw new Error('Premium access is required to complete this lesson.');
    }

    const idx = user.completedLessonIds.indexOf(lessonId);
    if (idx >= 0) {
      user.completedLessonIds.splice(idx, 1);
    } else {
      user.completedLessonIds.push(lessonId);
    }
    user.lastLessonId = lessonId;
    this.saveState();
    return this.toPublicUser(user);
  }

  public setLastLesson(userId: string, lessonId: string): UserProfile | null {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return null;
    user.lastLessonId = lessonId;
    this.saveState();
    return this.toPublicUser(user);
  }

  public toggleProjectCheckItem(userId: string, projectId: string, checkIndex: number): UserProfile | null {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return null;
    const project = this.state.projects.find((p) => p.id === projectId);
    if (!project || checkIndex < 0 || checkIndex >= project.testingChecklist.length) return null;

    const current = user.projectChecklistProgress[projectId] || [];
    const next = current.includes(checkIndex)
      ? current.filter((i) => i !== checkIndex)
      : [...current, checkIndex].sort((a, b) => a - b);

    user.projectChecklistProgress[projectId] = next;
    this.saveState();
    return this.toPublicUser(user);
  }

  private findLessonRaw(lessonId: string): Lesson | null {
    for (const m of this.state.modules) {
      const found = m.lessons.find((l) => l.id === lessonId);
      if (found) return found;
    }
    return null;
  }

  public getPricing(): CoursePricing {
    return { ...this.state.pricing };
  }

  public getActiveCheckoutAmountNgn(): number {
    return this.state.pricing.introductoryOfferActive
      ? this.state.pricing.introductoryPriceNgn
      : this.state.pricing.standardPriceNgn;
  }

  public recordVerifiedPaystackPayment(params: {
    reference: string;
    userId: string;
    amountNgn: number;
  }): { user: UserProfile; payment: PaymentRecord } {
    const user = this.state.users.find((u) => u.id === params.userId);
    if (!user) throw new Error('User not found.');

    const existing = this.state.payments.find((p) => p.reference === params.reference);
    if (existing) {
      user.hasPremiumAccess = true;
      user.accessSource = 'paystack';
      this.saveState();
      return { user: this.toPublicUser(user), payment: existing };
    }

    const payment: PaymentRecord = {
      id: `pay_${crypto.randomUUID().slice(0, 10)}`,
      reference: params.reference,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      amountNgn: params.amountNgn,
      currency: 'NGN',
      status: 'verified',
      provider: 'paystack',
      note: 'Verified via Paystack server API',
      verifiedAt: new Date().toISOString(),
    };

    user.hasPremiumAccess = true;
    user.accessSource = 'paystack';
    user.accessNote = `Paystack Ref: ${params.reference}`;
    this.state.payments.unshift(payment);
    this.saveState();
    return { user: this.toPublicUser(user), payment };
  }

  // ---- ADMIN METHODS ----

  public getAdminOverview() {
    return {
      modules: structuredClone(this.state.modules).sort((a, b) => a.number - b.number),
      projects: structuredClone(this.state.projects),
      promptLibrary: structuredClone(this.state.promptLibrary),
      pricing: { ...this.state.pricing },
      students: this.state.users.map((u) => this.toPublicUser(u)),
      payments: structuredClone(this.state.payments),
    };
  }

  public updatePricing(next: Partial<CoursePricing>): CoursePricing {
    if (typeof next.standardPriceNgn === 'number' && next.standardPriceNgn >= 0) {
      this.state.pricing.standardPriceNgn = Math.round(next.standardPriceNgn);
    }
    if (typeof next.introductoryPriceNgn === 'number' && next.introductoryPriceNgn >= 0) {
      this.state.pricing.introductoryPriceNgn = Math.round(next.introductoryPriceNgn);
    }
    if (typeof next.introductoryOfferLabel === 'string') {
      this.state.pricing.introductoryOfferLabel = next.introductoryOfferLabel.trim().slice(0, 140);
    }
    if (typeof next.introductoryOfferActive === 'boolean') {
      this.state.pricing.introductoryOfferActive = next.introductoryOfferActive;
    }
    this.saveState();
    return { ...this.state.pricing };
  }

  public upsertModule(payload: {
    id?: string;
    number: number;
    code: string;
    title: string;
    subtitle: string;
    description: string;
    learningObjectives: string[];
  }): Module {
    if (payload.id) {
      const existing = this.state.modules.find((m) => m.id === payload.id);
      if (existing) {
        existing.number = payload.number;
        existing.code = payload.code;
        existing.title = payload.title;
        existing.subtitle = payload.subtitle;
        existing.description = payload.description;
        existing.learningObjectives = payload.learningObjectives;
        this.saveState();
        return structuredClone(existing);
      }
    }
    const created: Module = {
      id: `mod-${crypto.randomUUID().slice(0, 8)}`,
      number: payload.number,
      code: payload.code,
      title: payload.title,
      subtitle: payload.subtitle,
      description: payload.description,
      learningObjectives: payload.learningObjectives,
      videos: [],
      lessons: [],
    };
    this.state.modules.push(created);
    this.saveState();
    return structuredClone(created);
  }

  public deleteModule(moduleId: string): boolean {
    const before = this.state.modules.length;
    this.state.modules = this.state.modules.filter((m) => m.id !== moduleId);
    if (this.state.modules.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  public upsertLesson(moduleId: string, lessonPayload: Partial<Lesson> & { title: string; description: string }): Lesson {
    const mod = this.state.modules.find((m) => m.id === moduleId);
    if (!mod) throw new Error('Module not found.');

    if (lessonPayload.id) {
      const existing = mod.lessons.find((l) => l.id === lessonPayload.id);
      if (existing) {
        existing.title = lessonPayload.title;
        existing.description = lessonPayload.description;
        if (typeof lessonPayload.order === 'number') existing.order = lessonPayload.order;
        if (typeof lessonPayload.durationMinutes === 'number') existing.durationMinutes = lessonPayload.durationMinutes;
        if (typeof lessonPayload.isFree === 'boolean') existing.isFree = lessonPayload.isFree;
        if (lessonPayload.status === 'published' || lessonPayload.status === 'outline') {
          existing.status = lessonPayload.status;
        }
        if (Array.isArray(lessonPayload.learningObjectives)) {
          existing.learningObjectives = lessonPayload.learningObjectives;
        }
        if (lessonPayload.content) {
          existing.content = {
            ...existing.content,
            ...lessonPayload.content,
          };
        }
        this.saveState();
        return structuredClone(existing);
      }
    }

    const created: Lesson = {
      id: `les-${crypto.randomUUID().slice(0, 8)}`,
      moduleId,
      order: lessonPayload.order ?? mod.lessons.length + 1,
      title: lessonPayload.title,
      description: lessonPayload.description,
      durationMinutes: lessonPayload.durationMinutes ?? 12,
      isFree: Boolean(lessonPayload.isFree),
      status: lessonPayload.status ?? 'published',
      learningObjectives: lessonPayload.learningObjectives ?? [],
      content: lessonPayload.content ?? {
        summary: lessonPayload.description,
        keyConcepts: [],
        takeaways: [],
      },
    };
    mod.lessons.push(created);
    this.saveState();
    return structuredClone(created);
  }

  public deleteLesson(moduleId: string, lessonId: string): boolean {
    const mod = this.state.modules.find((m) => m.id === moduleId);
    if (!mod) return false;
    const before = mod.lessons.length;
    mod.lessons = mod.lessons.filter((l) => l.id !== lessonId);
    if (mod.lessons.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  public upsertVideo(
    moduleId: string,
    payload: { id?: string; title: string; creator: string; youtubeUrl: string; whatYouWillLearn: string },
  ) {
    const mod = this.state.modules.find((m) => m.id === moduleId);
    if (!mod) throw new Error('Module not found.');
    const videoId = extractYoutubeId(payload.youtubeUrl);
    if (!videoId) {
      throw new Error('Please provide a valid YouTube watch or youtu.be video URL.');
    }

    if (payload.id) {
      const existing = mod.videos.find((v) => v.id === payload.id);
      if (existing) {
        existing.title = payload.title;
        existing.creator = payload.creator;
        existing.youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
        existing.videoId = videoId;
        existing.whatYouWillLearn = payload.whatYouWillLearn;
        this.saveState();
        return { ...existing };
      }
    }

    const created = {
      id: `vid-${crypto.randomUUID().slice(0, 8)}`,
      moduleId,
      title: payload.title,
      creator: payload.creator,
      youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
      videoId,
      whatYouWillLearn: payload.whatYouWillLearn,
    };
    mod.videos.push(created);
    this.saveState();
    return { ...created };
  }

  public deleteVideo(moduleId: string, videoId: string): boolean {
    const mod = this.state.modules.find((m) => m.id === moduleId);
    if (!mod) return false;
    const before = mod.videos.length;
    mod.videos = mod.videos.filter((v) => v.id !== videoId);
    if (mod.videos.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  public upsertPromptTemplate(payload: Partial<PromptTemplate> & { title: string; prompt: string; tool: PromptTemplate['tool']; useCase: string }): PromptTemplate {
    if (payload.id) {
      const existing = this.state.promptLibrary.find((p) => p.id === payload.id);
      if (existing) {
        existing.title = payload.title;
        existing.tool = payload.tool;
        existing.useCase = payload.useCase;
        existing.prompt = payload.prompt;
        this.saveState();
        return { ...existing };
      }
    }
    const created: PromptTemplate = {
      id: `pt-${crypto.randomUUID().slice(0, 8)}`,
      title: payload.title,
      tool: payload.tool,
      useCase: payload.useCase,
      prompt: payload.prompt,
    };
    this.state.promptLibrary.push(created);
    this.saveState();
    return { ...created };
  }

  public deletePromptTemplate(promptId: string): boolean {
    const before = this.state.promptLibrary.length;
    this.state.promptLibrary = this.state.promptLibrary.filter((p) => p.id !== promptId);
    if (this.state.promptLibrary.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  public grantOrRevokeStudentAccess(params: {
    userId: string;
    grant: boolean;
    amountNgn?: number;
    note?: string;
  }): { user: UserProfile; payment?: PaymentRecord } {
    const user = this.state.users.find((u) => u.id === params.userId);
    if (!user) throw new Error('Student not found.');

    user.hasPremiumAccess = params.grant;
    user.accessSource = params.grant ? 'manual_grant' : 'free';
    user.accessNote = params.note?.trim() || (params.grant ? 'Manually granted by instructor' : 'Access revoked');

    let payment: PaymentRecord | undefined;
    if (params.grant) {
      const amt = typeof params.amountNgn === 'number' && params.amountNgn >= 0 ? Math.round(params.amountNgn) : 10000;
      payment = {
        id: `pay_man_${crypto.randomUUID().slice(0, 8)}`,
        reference: `MANUAL-${Date.now().toString(36).toUpperCase()}`,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        amountNgn: amt,
        currency: 'NGN',
        status: 'manual_grant',
        provider: 'manual',
        note: params.note?.trim() || `Manual grant (₦${amt.toLocaleString('en-NG')})`,
        verifiedAt: new Date().toISOString(),
      };
      this.state.payments.unshift(payment);
    }

    this.saveState();
    return { user: this.toPublicUser(user), payment };
  }

  public createStudentAndGrant(params: {
    name: string;
    email: string;
    tempPassword: string;
    grantPremium: boolean;
    amountNgn?: number;
    note?: string;
  }): { user: UserProfile; payment?: PaymentRecord } {
    const cleanEmail = params.email.trim().toLowerCase();
    const existing = this.state.users.find((u) => u.email === cleanEmail);
    if (existing) {
      return this.grantOrRevokeStudentAccess({
        userId: existing.id,
        grant: params.grantPremium,
        amountNgn: params.amountNgn,
        note: params.note,
      });
    }
    const { hash, salt } = hashPassword(params.tempPassword);
    const created: StoredUser = {
      id: `usr_${crypto.randomUUID().slice(0, 10)}`,
      name: params.name.trim(),
      email: cleanEmail,
      role: 'student',
      hasPremiumAccess: false,
      accessSource: 'free',
      completedLessonIds: [],
      projectChecklistProgress: {},
      createdAt: new Date().toISOString(),
      passwordHash: hash,
      passwordSalt: salt,
    };
    this.state.users.push(created);
    this.saveState();
    if (params.grantPremium) {
      return this.grantOrRevokeStudentAccess({
        userId: created.id,
        grant: true,
        amountNgn: params.amountNgn ?? 10000,
        note: params.note || 'First-student founding discount (₦10,000)',
      });
    }
    return { user: this.toPublicUser(created) };
  }
}

export const academyStore = new AcademyStore();
