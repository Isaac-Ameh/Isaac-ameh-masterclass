import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  getClerkPublishableKey,
  isClerkConfigured,
  type VerifiedClerkIdentity,
} from './clerkAuth.ts';
import {
  DEFAULT_PRICING,
  INITIAL_COUPONS,
  INITIAL_FAQS,
  INITIAL_MODULES,
  INITIAL_PROJECTS,
  INITIAL_PROMPT_LIBRARY,
  INSTRUCTOR_ADMIN_EMAIL,
  MASTERCLASS_NAME,
} from '../src/data/courseSeed.ts';
import type {
  CertificateEligibility,
  CertificateRecord,
  Coupon,
  CouponUsageLog,
  CouponValidationResult,
  CoursePricing,
  FaqItem,
  Lesson,
  LessonPreview,
  Module,
  PaymentRecord,
  PracticalProject,
  PromptTemplate,
  PublicCourseData,
  PublicModule,
  UserProfile,
  WorkshopSubmission,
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
  schemaVersion: number;
  courseTitle: string;
  courseSubtitle: string;
  instructorName: string;
  pricing: CoursePricing;
  modules: Module[];
  projects: PracticalProject[];
  promptLibrary: PromptTemplate[];
  faqs: FaqItem[];
  coupons: Coupon[];
  couponUsageLogs: CouponUsageLog[];
  users: StoredUser[];
  payments: PaymentRecord[];
  certificates: CertificateRecord[];
  sessions?: SessionRecord[];
  claimedAdminHash?: string;
  claimedAdminSalt?: string;
  claimedAdminEmail?: string;
}

const CURRENT_SCHEMA_VERSION = 7;

const CERTIFIED_SKILLS = [
  'Web Architecture & Client Discovery',
  'AI Ideation & Surgical Prompt Engineering',
  'UI/UX Hierarchy & Design with Google Stitch',
  'Full-Stack Building with Google AI Studio',
  'Supabase PostgreSQL, Clerk Auth & Paystack',
  'GitHub Version Control, Resend & Deployment',
];

const CERTIFIED_PROJECTS = [
  'Barbing Salon Booking Website',
  'Modern Restaurant & Reservations',
  'Private School Admissions & CMS',
  'Client Management Web App',
  'Deployed Personal Portfolio',
];
const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'isaac-ameh-data')
  : path.resolve(process.cwd(), '.data');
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

// Optional non-blocking mirror to Supabase when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are configured
async function syncRowToSupabase(table: string, row: Record<string, unknown>) {
  const url = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !serviceKey) return;
  try {
    await fetch(`${url}/rest/v1/${encodeURIComponent(table)}`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify(row),
    });
  } catch (err) {
    console.error(`Supabase mirror sync skipped for ${table}:`, err);
  }
}

class AcademyStore {
  private state: PersistedState;
  private sessions: Map<string, SessionRecord> = new Map();

  constructor() {
    ensureDirs();
    this.state = this.loadState();
    const now = Date.now();
    for (const s of this.state.sessions || []) {
      if (s && s.tokenHash && s.userId && s.expiresAt > now) {
        this.sessions.set(s.tokenHash, s);
      }
    }
  }

  private createDefaultState(): PersistedState {
    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      courseTitle: MASTERCLASS_NAME,
      courseSubtitle:
        'Master website architecture, UI/UX design with Google Stitch, iterative builds in Google AI Studio, Supabase, Clerk, and Paystack deployment—without memorising code syntax.',
      instructorName: 'Isaac Ameh',
      pricing: { ...DEFAULT_PRICING },
      modules: structuredClone(INITIAL_MODULES),
      projects: structuredClone(INITIAL_PROJECTS),
      promptLibrary: structuredClone(INITIAL_PROMPT_LIBRARY),
      faqs: structuredClone(INITIAL_FAQS),
      coupons: structuredClone(INITIAL_COUPONS),
      couponUsageLogs: [],
      users: [],
      payments: [],
      certificates: [],
    };
  }

  private loadState(): PersistedState {
    try {
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed && Array.isArray(parsed.modules) && parsed.pricing) {
          const normalizedUsers: StoredUser[] = Array.isArray(parsed.users)
            ? parsed.users.map((u) => ({
                ...u,
                completedLessonIds: Array.isArray(u.completedLessonIds) ? u.completedLessonIds : [],
                projectChecklistProgress: u.projectChecklistProgress && typeof u.projectChecklistProgress === 'object' ? u.projectChecklistProgress : {},
                workshopProgress: u.workshopProgress && typeof u.workshopProgress === 'object' ? u.workshopProgress : {},
                workshopSubmissions: u.workshopSubmissions && typeof u.workshopSubmissions === 'object' ? u.workshopSubmissions : {},
                lastLoginAt: u.lastLoginAt || u.createdAt,
                loginCount: typeof u.loginCount === 'number' ? u.loginCount : 1,
              }))
            : [];

          const normalizedLogs: CouponUsageLog[] = Array.isArray(parsed.couponUsageLogs)
            ? parsed.couponUsageLogs
            : [];
          const normalizedCertificates: CertificateRecord[] = Array.isArray(parsed.certificates)
            ? parsed.certificates
            : [];

          // Upgrade seamlessly to v7 preserving users, claimed instructor credentials, coupons, payments, certificates, and pricing while enforcing JERRYFX ₦5,000 and adding new curriculum lessons/prompts
          if ((parsed.schemaVersion ?? 1) < CURRENT_SCHEMA_VERSION) {
            const existingCoupons = Array.isArray(parsed.coupons) ? [...parsed.coupons] : [];
            const filteredCoupons = existingCoupons
              .filter((c) => !(c.id === 'cpn-founding-10k' && c.usedCount === 0))
              .map((c) => {
                if (c.code.toUpperCase() === 'JERRYFX') {
                  return {
                    ...c,
                    discountType: 'fixed_price' as const,
                    value: 5000,
                    description:
                      'JERRYFX promo code — reduces the ₦10,000 fee to ₦5,000 final price (unlimited until paused in Admin).',
                  };
                }
                return c;
              });
            const hasJerryfx = filteredCoupons.some((c) => c.code.toUpperCase() === 'JERRYFX');
            const mergedCoupons = hasJerryfx
              ? filteredCoupons
              : [...structuredClone(INITIAL_COUPONS), ...filteredCoupons];

            const sanitizedPricing = { ...DEFAULT_PRICING, ...parsed.pricing };
            if (
              typeof sanitizedPricing.introductoryOfferLabel === 'string' &&
              sanitizedPricing.introductoryOfferLabel.toUpperCase().includes('JERRYFX')
            ) {
              sanitizedPricing.introductoryOfferLabel = DEFAULT_PRICING.introductoryOfferLabel;
            }

            const upgraded: PersistedState = {
              ...this.createDefaultState(),
              users: normalizedUsers,
              payments: Array.isArray(parsed.payments) ? parsed.payments : [],
              certificates: normalizedCertificates,
              coupons: mergedCoupons,
              couponUsageLogs: normalizedLogs,
              pricing: sanitizedPricing,
              ...(parsed.claimedAdminHash ? { claimedAdminHash: parsed.claimedAdminHash } : {}),
              ...(parsed.claimedAdminSalt ? { claimedAdminSalt: parsed.claimedAdminSalt } : {}),
              ...(parsed.claimedAdminEmail ? { claimedAdminEmail: parsed.claimedAdminEmail } : {}),
            };
            this.saveState(upgraded);
            return upgraded;
          }
          return {
            ...(parsed as PersistedState),
            users: normalizedUsers,
            couponUsageLogs: normalizedLogs,
            certificates: normalizedCertificates,
          };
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
      throw new Error('Instructor admin access is already configured. Please sign in.');
    }
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail !== INSTRUCTOR_ADMIN_EMAIL) {
      throw new Error(`Instructor ownership is reserved exclusively for ${INSTRUCTOR_ADMIN_EMAIL}.`);
    }
    const cleanName = name.trim() || 'Isaac Ameh';
    const { hash, salt } = hashPassword(password);

    this.state.claimedAdminHash = hash;
    this.state.claimedAdminSalt = salt;
    this.state.claimedAdminEmail = cleanEmail;

    const nowIso = new Date().toISOString();
    let adminUser = this.state.users.find((u) => u.email === cleanEmail);
    if (!adminUser) {
      adminUser = {
        id: `usr_admin_${crypto.randomUUID().slice(0, 8)}`,
        name: cleanName,
        email: cleanEmail,
        role: 'admin',
        hasPremiumAccess: true,
        accessSource: 'manual_grant',
        accessNote: 'Masterclass Instructor & Admin',
        completedLessonIds: [],
        projectChecklistProgress: {},
        workshopProgress: {},
        workshopSubmissions: {},
        lastLoginAt: nowIso,
        loginCount: 1,
        createdAt: nowIso,
        passwordHash: hash,
        passwordSalt: salt,
      };
      this.state.users.push(adminUser);
    } else {
      adminUser.role = 'admin';
      adminUser.name = cleanName;
      adminUser.hasPremiumAccess = true;
      adminUser.passwordHash = hash;
      adminUser.passwordSalt = salt;
      adminUser.lastLoginAt = nowIso;
      adminUser.loginCount = (adminUser.loginCount ?? 0) + 1;
    }

    this.saveState();
    void syncRowToSupabase('users', {
      id: adminUser.id,
      name: adminUser.name,
      email: adminUser.email,
      role: adminUser.role,
      has_premium_access: true,
      access_source: 'manual_grant',
    });
    const token = this.createSession(adminUser.id, 'admin');
    return { user: this.toPublicUser(adminUser), token };
  }

  public loginAdmin(passcode: string, emailInput?: string): { user: UserProfile; token: string } | null {
    const cleanEmail = (emailInput || INSTRUCTOR_ADMIN_EMAIL).trim().toLowerCase();
    if (cleanEmail !== INSTRUCTOR_ADMIN_EMAIL) {
      return null;
    }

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

    const nowIso = new Date().toISOString();
    let adminUser = this.state.users.find((u) => u.email === INSTRUCTOR_ADMIN_EMAIL);
    if (!adminUser) {
      const { hash, salt } = hashPassword(crypto.randomBytes(24).toString('hex'));
      adminUser = {
        id: `usr_admin_${crypto.randomUUID().slice(0, 8)}`,
        name: 'Isaac Ameh',
        email: INSTRUCTOR_ADMIN_EMAIL,
        role: 'admin',
        hasPremiumAccess: true,
        accessSource: 'manual_grant',
        accessNote: 'Masterclass Instructor & Admin',
        completedLessonIds: [],
        projectChecklistProgress: {},
        workshopProgress: {},
        workshopSubmissions: {},
        lastLoginAt: nowIso,
        loginCount: 1,
        createdAt: nowIso,
        passwordHash: hash,
        passwordSalt: salt,
      };
      this.state.users.push(adminUser);
      this.saveState();
    } else {
      if (adminUser.role !== 'admin') {
        adminUser.role = 'admin';
        adminUser.hasPremiumAccess = true;
      }
      adminUser.lastLoginAt = nowIso;
      adminUser.loginCount = (adminUser.loginCount ?? 0) + 1;
      this.saveState();
    }

    const token = this.createSession(adminUser.id, 'admin');
    return { user: this.toPublicUser(adminUser), token };
  }

  public registerStudent(name: string, email: string, password: string): { user: UserProfile; token: string } {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === INSTRUCTOR_ADMIN_EMAIL) {
      throw new Error(
        `This email (${INSTRUCTOR_ADMIN_EMAIL}) is reserved for Instructor access. Please use the Sign In tab instead.`,
      );
    }
    const cleanName = name.trim();
    if (this.state.users.some((u) => u.email === cleanEmail)) {
      throw new Error('An account with this email already exists. Please sign in instead.');
    }
    const { hash, salt } = hashPassword(password);
    const nowIso = new Date().toISOString();
    const user: StoredUser = {
      id: `usr_${crypto.randomUUID().slice(0, 10)}`,
      name: cleanName,
      email: cleanEmail,
      role: 'student',
      hasPremiumAccess: false,
      accessSource: 'free',
      completedLessonIds: [],
      projectChecklistProgress: {},
      workshopProgress: {},
      workshopSubmissions: {},
      lastLoginAt: nowIso,
      loginCount: 1,
      createdAt: nowIso,
      passwordHash: hash,
      passwordSalt: salt,
    };
    this.state.users.push(user);
    this.saveState();
    void syncRowToSupabase('users', {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      has_premium_access: false,
      access_source: 'free',
    });
    const token = this.createSession(user.id, 'student');
    return { user: this.toPublicUser(user), token };
  }

  public loginStudent(email: string, password: string): { user: UserProfile; token: string } | null {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === INSTRUCTOR_ADMIN_EMAIL) {
      return this.loginAdmin(password, cleanEmail);
    }
    const user = this.state.users.find((u) => u.email === cleanEmail);
    if (!user) return null;
    if (!verifyPassword(password, user.passwordHash, user.passwordSalt)) {
      return null;
    }
    user.lastLoginAt = new Date().toISOString();
    user.loginCount = (user.loginCount ?? 0) + 1;
    this.saveState();
    const token = this.createSession(user.id, user.role);
    return { user: this.toPublicUser(user), token };
  }

  public syncClerkUser(identity: VerifiedClerkIdentity): UserProfile {
    const cleanEmail = identity.email.trim().toLowerCase();
    const isVerifiedInstructor = cleanEmail === INSTRUCTOR_ADMIN_EMAIL && identity.emailVerified;
    const nowIso = new Date().toISOString();

    let user = this.state.users.find((u) => u.email === cleanEmail);
    if (!user) {
      const { hash, salt } = hashPassword(crypto.randomBytes(32).toString('hex'));
      user = {
        id: isVerifiedInstructor
          ? `usr_admin_${crypto.randomUUID().slice(0, 8)}`
          : `usr_${crypto.randomUUID().slice(0, 10)}`,
        name: identity.name.trim().slice(0, 100) || (isVerifiedInstructor ? 'Isaac Ameh' : 'Student'),
        email: cleanEmail,
        role: isVerifiedInstructor ? 'admin' : 'student',
        hasPremiumAccess: isVerifiedInstructor,
        accessSource: isVerifiedInstructor ? 'manual_grant' : 'free',
        accessNote: isVerifiedInstructor ? 'Masterclass Instructor & Admin (Clerk Verified)' : undefined,
        completedLessonIds: [],
        projectChecklistProgress: {},
        workshopProgress: {},
        workshopSubmissions: {},
        lastLoginAt: nowIso,
        loginCount: 1,
        createdAt: nowIso,
        passwordHash: hash,
        passwordSalt: salt,
      };
      this.state.users.push(user);
      this.saveState();
      void syncRowToSupabase('users', {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        has_premium_access: user.hasPremiumAccess,
        access_source: user.accessSource,
      });
      return this.toPublicUser(user);
    }

    let changed = false;
    if (isVerifiedInstructor && (user.role !== 'admin' || !user.hasPremiumAccess)) {
      user.role = 'admin';
      user.hasPremiumAccess = true;
      user.accessSource = 'manual_grant';
      user.accessNote = 'Masterclass Instructor & Admin (Clerk Verified)';
      changed = true;
    }

    if (
      identity.name &&
      identity.name.trim().length >= 2 &&
      (!user.name || user.name === 'Student' || user.name === cleanEmail.split('@')[0])
    ) {
      user.name = identity.name.trim().slice(0, 100);
      changed = true;
    }

    const lastMs = user.lastLoginAt ? Date.parse(user.lastLoginAt) : 0;
    if (!lastMs || Date.now() - lastMs > 5 * 60 * 1000) {
      user.lastLoginAt = nowIso;
      user.loginCount = (user.loginCount ?? 0) + 1;
      changed = true;
    }

    if (changed) {
      this.saveState();
    }

    return this.toPublicUser(user);
  }

  private persistSessions() {
    const now = Date.now();
    const active: SessionRecord[] = [];
    for (const [key, rec] of this.sessions.entries()) {
      if (rec.expiresAt > now) {
        active.push(rec);
      } else {
        this.sessions.delete(key);
      }
    }
    this.state.sessions = active;
    this.saveState();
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
    this.persistSessions();
    return rawToken;
  }

  public getUserByToken(rawToken: string | null): UserProfile | null {
    if (!rawToken) return null;
    const session = this.sessions.get(hashToken(rawToken));
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
      this.sessions.delete(session.tokenHash);
      this.persistSessions();
      return null;
    }
    const user = this.state.users.find((u) => u.id === session.userId);
    if (!user) return null;
    return this.toPublicUser(user);
  }

  public revokeSession(rawToken: string | null) {
    if (!rawToken) return;
    if (this.sessions.delete(hashToken(rawToken))) {
      this.persistSessions();
    }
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
      completedLessonIds: [...(u.completedLessonIds || [])],
      projectChecklistProgress: { ...(u.projectChecklistProgress || {}) },
      workshopProgress: structuredClone(u.workshopProgress || {}),
      workshopSubmissions: structuredClone(u.workshopSubmissions || {}),
      lastLessonId: u.lastLessonId,
      lastLoginAt: u.lastLoginAt || u.createdAt,
      loginCount: typeof u.loginCount === 'number' ? u.loginCount : 1,
      createdAt: u.createdAt,
    };
  }

  // Strictly enforces Sign-In Gate on ALL lessons AND server-side Premium gating
  public getPublicCourseData(user: UserProfile | null): PublicCourseData {
    const isAuthenticated = Boolean(user);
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
            const unlocked = isAuthenticated && (lesson.isFree || canViewPremium);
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
              requiresAuth: !isAuthenticated,
              ...(unlocked ? { content: structuredClone(lesson.content) } : {}),
            };
          }),
      }));

    return {
      courseTitle: this.state.courseTitle,
      courseSubtitle: this.state.courseSubtitle,
      instructorName: this.state.instructorName,
      adminEmail: INSTRUCTOR_ADMIN_EMAIL,
      pricing: { ...this.state.pricing },
      modules: publicModules,
      projects: structuredClone(this.state.projects),
      promptLibrary: this.state.promptLibrary.map((p) => ({
        ...p,
        prompt: canViewPremium ? p.prompt : '',
      })),
      faqs: structuredClone(this.state.faqs),
      paystackConfigured: Boolean((process.env.PAYSTACK_SECRET_KEY || '').trim()),
      supabaseConfigured: Boolean(
        (process.env.SUPABASE_URL || '').trim() && (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim(),
      ),
      clerkConfigured: isClerkConfigured(),
      clerkPublishableKey: isClerkConfigured() ? getClerkPublishableKey() : '',
      adminClaimed: this.isAdminConfigured(),
    };
  }

  public getLessonForUser(lessonId: string, user: UserProfile): LessonPreview | null {
    const canViewPremium = user.hasPremiumAccess || user.role === 'admin';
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
    this.evaluateAndIssueCertificate(user.id);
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

  public toggleWorkshopStep(userId: string, lessonId: string, stepKey: string): UserProfile | null {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return null;
    const lesson = this.findLessonRaw(lessonId);
    if (!lesson || !lesson.content?.workshop) return null;
    if (!lesson.isFree && !user.hasPremiumAccess && user.role !== 'admin') {
      throw new Error('Full Masterclass access is required to track progress in this workshop.');
    }
    const cleanKey = stepKey.trim();
    if (!/^[a-zA-Z0-9_-]{2,48}$/.test(cleanKey)) {
      throw new Error('Invalid workshop step key.');
    }

    if (!user.workshopProgress) {
      user.workshopProgress = {};
    }
    const current = user.workshopProgress[lessonId] || [];
    user.workshopProgress[lessonId] = current.includes(cleanKey)
      ? current.filter((k) => k !== cleanKey)
      : [...current, cleanKey];
    user.lastLessonId = lessonId;
    this.saveState();
    return this.toPublicUser(user);
  }

  public saveWorkshopSubmission(
    userId: string,
    lessonId: string,
    payload: Omit<WorkshopSubmission, 'updatedAt'>,
  ): UserProfile | null {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return null;
    const lesson = this.findLessonRaw(lessonId);
    if (!lesson || !lesson.content?.workshop) return null;
    if (!lesson.isFree && !user.hasPremiumAccess && user.role !== 'admin') {
      throw new Error('Full Masterclass access is required to save submissions for this workshop.');
    }

    const rawUrl = (payload.liveUrl || '').trim();
    let safeUrl = '';
    if (rawUrl) {
      let parsed: URL;
      try {
        parsed = new URL(rawUrl);
      } catch {
        throw new Error('Please enter a valid live website URL starting with https:// or http://.');
      }
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        throw new Error('Only https:// or http:// website links are allowed.');
      }
      safeUrl = parsed.toString().slice(0, 300);
    }

    const allowedMoods = ['dark-luxury', 'warm-editorial', 'crisp-minimal', 'bold-vibrant'] as const;
    const safeMood =
      payload.designMood && (allowedMoods as readonly string[]).includes(payload.designMood)
        ? payload.designMood
        : lesson.content.workshop.defaultDesignMood;

    if (!user.workshopSubmissions) {
      user.workshopSubmissions = {};
    }
    user.workshopSubmissions[lessonId] = {
      liveUrl: safeUrl,
      notes: (payload.notes || '').trim().slice(0, 1200),
      brandName: (payload.brandName || lesson.content.workshop.defaultBrandName).trim().slice(0, 100),
      location: (payload.location || lesson.content.workshop.defaultLocation).trim().slice(0, 100),
      signatureOffer: (payload.signatureOffer || lesson.content.workshop.defaultSignatureOffer).trim().slice(0, 160),
      designMood: safeMood,
      customTaste: (payload.customTaste || '').trim().slice(0, 260),
      updatedAt: new Date().toISOString(),
    };
    user.lastLessonId = lessonId;
    this.saveState();
    this.evaluateAndIssueCertificate(user.id);
    return this.toPublicUser(user);
  }

  // ---- CERTIFICATE OF COMPLETION ENGINE (100% LESSONS + PORTFOLIO URL GATE) ----

  private isValidHttpUrl(raw?: string): boolean {
    if (!raw || typeof raw !== 'string') return false;
    try {
      const u = new URL(raw.trim());
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch {
      return false;
    }
  }

  private getPortfolioLessonId(): string {
    for (const mod of this.state.modules) {
      for (const les of mod.lessons) {
        if (les.content?.workshop?.isStudentAssignment || les.id === 'les-9-1') {
          return les.id;
        }
      }
    }
    return 'les-9-1';
  }

  public getCertificateEligibility(userId: string): CertificateEligibility {
    const user = this.state.users.find((u) => u.id === userId);
    const allLessonIds = this.state.modules.flatMap((m) => m.lessons.map((l) => l.id));
    const totalLessonsCount = allLessonIds.length;

    if (!user) {
      return {
        eligible: false,
        hasPremiumAccess: false,
        completedLessonsCount: 0,
        totalLessonsCount,
        allLessonsCompleted: false,
        portfolioUrl: '',
        hasPortfolioUrl: false,
      };
    }

    const completedSet = new Set(user.completedLessonIds || []);
    const completedLessonsCount = allLessonIds.filter((id) => completedSet.has(id)).length;
    const allLessonsCompleted = totalLessonsCount > 0 && completedLessonsCount >= totalLessonsCount;

    const portfolioLessonId = this.getPortfolioLessonId();
    const rawPortfolioUrl = user.workshopSubmissions?.[portfolioLessonId]?.liveUrl?.trim() || '';
    const hasPortfolioUrl = this.isValidHttpUrl(rawPortfolioUrl);
    const hasPremiumAccess = Boolean(user.hasPremiumAccess || user.role === 'admin');

    return {
      eligible: hasPremiumAccess && allLessonsCompleted && hasPortfolioUrl,
      hasPremiumAccess,
      completedLessonsCount,
      totalLessonsCount,
      allLessonsCompleted,
      portfolioUrl: hasPortfolioUrl ? rawPortfolioUrl : '',
      hasPortfolioUrl,
    };
  }

  public evaluateAndIssueCertificate(
    userId: string,
    options?: { recipientName?: string; forceIssue?: boolean; portfolioUrl?: string },
  ): CertificateRecord | null {
    const user = this.state.users.find((u) => u.id === userId);
    if (!user) return null;

    if (!Array.isArray(this.state.certificates)) {
      this.state.certificates = [];
    }

    const eligibility = this.getCertificateEligibility(userId);
    const existing = this.state.certificates.find((c) => c.userId === userId);
    const cleanPortfolioUrl =
      options?.portfolioUrl && this.isValidHttpUrl(options.portfolioUrl)
        ? options.portfolioUrl.trim().slice(0, 300)
        : eligibility.portfolioUrl;

    if (existing) {
      let changed = false;
      if (cleanPortfolioUrl && existing.portfolioUrl !== cleanPortfolioUrl) {
        existing.portfolioUrl = cleanPortfolioUrl;
        changed = true;
      }
      if (options?.recipientName && options.recipientName.trim().length >= 2) {
        existing.recipientName = options.recipientName.trim().slice(0, 100);
        changed = true;
      }
      if (changed) {
        this.saveState();
      }
      return { ...existing };
    }

    if (!eligibility.eligible && !options?.forceIssue) {
      return null;
    }

    const year = new Date().getFullYear();
    let certificateCode = `IAM-${year}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    while (this.state.certificates.some((c) => c.certificateCode === certificateCode)) {
      certificateCode = `IAM-${year}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    }

    const created: CertificateRecord = {
      id: `cert_${crypto.randomUUID().slice(0, 10)}`,
      certificateCode,
      userId: user.id,
      recipientName:
        options?.recipientName && options.recipientName.trim().length >= 2
          ? options.recipientName.trim().slice(0, 100)
          : user.name,
      courseTitle: this.state.courseTitle,
      instructorName: this.state.instructorName,
      portfolioUrl: cleanPortfolioUrl,
      completedLessonsCount: eligibility.completedLessonsCount,
      totalLessonsCount: eligibility.totalLessonsCount,
      skillsLearned: [...CERTIFIED_SKILLS],
      projectsCompleted: [...CERTIFIED_PROJECTS],
      issuedAt: new Date().toISOString(),
      revoked: false,
    };

    this.state.certificates.unshift(created);
    this.saveState();
    return { ...created };
  }

  public getCertificateStatusForUser(userId: string): {
    eligibility: CertificateEligibility;
    certificate: CertificateRecord | null;
  } {
    const eligibility = this.getCertificateEligibility(userId);
    const certificate = this.evaluateAndIssueCertificate(userId);
    return { eligibility, certificate };
  }

  public verifyCertificateByCode(rawCode: string): CertificateRecord | null {
    const clean = rawCode.trim().toUpperCase();
    if (!clean || clean.length < 6 || clean.length > 40) return null;
    const found = (this.state.certificates || []).find(
      (c) => c.certificateCode.toUpperCase() === clean,
    );
    return found ? { ...found } : null;
  }

  public setCertificateRevokeStatus(
    certificateId: string,
    revoked: boolean,
    revokedReason?: string,
  ): CertificateRecord | null {
    const cert = (this.state.certificates || []).find((c) => c.id === certificateId);
    if (!cert) return null;
    cert.revoked = Boolean(revoked);
    cert.revokedReason = revoked
      ? (revokedReason || 'Revoked by instructor').trim().slice(0, 200)
      : undefined;
    this.saveState();
    return { ...cert };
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

  public getBaseCheckoutAmountNgn(): number {
    return this.state.pricing.introductoryOfferActive
      ? this.state.pricing.introductoryPriceNgn
      : this.state.pricing.standardPriceNgn;
  }

  // ---- COUPON ENGINE (SERVER-AUTHORITATIVE) ----

  public validateCoupon(rawCode: string): CouponValidationResult {
    const code = rawCode.trim().toUpperCase();
    const basePrice = this.getBaseCheckoutAmountNgn();

    if (!code) {
      throw new Error('Please enter a coupon code.');
    }

    const coupon = this.state.coupons.find((c) => c.code.toUpperCase() === code);
    if (!coupon) {
      throw new Error(`Coupon "${code}" was not found.`);
    }
    if (!coupon.active) {
      throw new Error(`Coupon "${code}" is currently inactive.`);
    }
    if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
      throw new Error(`Coupon "${code}" has expired.`);
    }
    if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
      throw new Error(`Coupon "${code}" has reached its maximum redemption limit.`);
    }

    let finalPrice = basePrice;
    if (coupon.discountType === 'fixed_price') {
      finalPrice = Math.max(0, Math.min(basePrice, Math.round(coupon.value)));
    } else if (coupon.discountType === 'fixed_off') {
      finalPrice = Math.max(0, basePrice - Math.round(coupon.value));
    } else if (coupon.discountType === 'percent_off') {
      const pct = Math.max(0, Math.min(100, coupon.value));
      finalPrice = Math.max(0, Math.round(basePrice * (1 - pct / 100)));
    }

    return {
      valid: true,
      code: coupon.code,
      description: coupon.description,
      originalPriceNgn: basePrice,
      finalPriceNgn: finalPrice,
      savingsNgn: Math.max(0, basePrice - finalPrice),
    };
  }

  public upsertCoupon(payload: {
    id?: string;
    code: string;
    description: string;
    discountType: Coupon['discountType'];
    value: number;
    maxUses: number;
    expiresAt?: string;
    active: boolean;
  }): Coupon {
    const cleanCode = payload.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (cleanCode.length < 3 || cleanCode.length > 32) {
      throw new Error('Coupon code must be 3–32 letters or numbers.');
    }

    const duplicate = this.state.coupons.find(
      (c) => c.code.toUpperCase() === cleanCode && c.id !== payload.id,
    );
    if (duplicate) {
      throw new Error(`A coupon with code "${cleanCode}" already exists.`);
    }

    if (payload.id) {
      const existing = this.state.coupons.find((c) => c.id === payload.id);
      if (existing) {
        existing.code = cleanCode;
        existing.description = payload.description.trim().slice(0, 200);
        existing.discountType = payload.discountType;
        existing.value = Math.max(0, Math.round(payload.value));
        existing.maxUses = Math.max(0, Math.round(payload.maxUses));
        existing.expiresAt = payload.expiresAt ? payload.expiresAt : undefined;
        existing.active = Boolean(payload.active);
        this.saveState();
        void syncRowToSupabase('coupons', {
          id: existing.id,
          code: existing.code,
          description: existing.description,
          discount_type: existing.discountType,
          value: existing.value,
          max_uses: existing.maxUses,
          used_count: existing.usedCount,
          expires_at: existing.expiresAt ?? null,
          active: existing.active,
        });
        return { ...existing };
      }
    }

    const created: Coupon = {
      id: `cpn-${crypto.randomUUID().slice(0, 8)}`,
      code: cleanCode,
      description: payload.description.trim().slice(0, 200),
      discountType: payload.discountType,
      value: Math.max(0, Math.round(payload.value)),
      maxUses: Math.max(0, Math.round(payload.maxUses)),
      usedCount: 0,
      expiresAt: payload.expiresAt ? payload.expiresAt : undefined,
      active: payload.active !== false,
      createdAt: new Date().toISOString(),
    };
    this.state.coupons.unshift(created);
    this.saveState();
    void syncRowToSupabase('coupons', {
      id: created.id,
      code: created.code,
      description: created.description,
      discount_type: created.discountType,
      value: created.value,
      max_uses: created.maxUses,
      used_count: 0,
      expires_at: created.expiresAt ?? null,
      active: created.active,
    });
    return { ...created };
  }

  public logCouponUsage(params: Omit<CouponUsageLog, 'id' | 'createdAt'>): CouponUsageLog {
    if (!Array.isArray(this.state.couponUsageLogs)) {
      this.state.couponUsageLogs = [];
    }
    const cleanCode = params.couponCode.trim().toUpperCase();
    const now = Date.now();
    // Deduplicate identical 'applied' checks from the same user within 60 seconds
    if (params.status === 'applied') {
      const recent = this.state.couponUsageLogs.find(
        (entry) =>
          entry.userId === params.userId &&
          entry.couponCode === cleanCode &&
          entry.status === 'applied' &&
          now - new Date(entry.createdAt).getTime() < 60_000,
      );
      if (recent) return { ...recent };
    }

    const logEntry: CouponUsageLog = {
      id: `clog_${crypto.randomUUID().slice(0, 10)}`,
      couponCode: cleanCode,
      userId: params.userId,
      userName: params.userName,
      userEmail: params.userEmail,
      originalPriceNgn: params.originalPriceNgn,
      finalPriceNgn: params.finalPriceNgn,
      status: params.status,
      createdAt: new Date(now).toISOString(),
    };

    this.state.couponUsageLogs.unshift(logEntry);
    if (this.state.couponUsageLogs.length > 500) {
      this.state.couponUsageLogs = this.state.couponUsageLogs.slice(0, 500);
    }
    this.saveState();
    return { ...logEntry };
  }

  public deleteCoupon(couponId: string): boolean {
    const before = this.state.coupons.length;
    this.state.coupons = this.state.coupons.filter((c) => c.id !== couponId);
    if (this.state.coupons.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  public recordVerifiedPaystackPayment(params: {
    reference: string;
    userId: string;
    amountNgn: number;
    originalAmountNgn?: number;
    couponCode?: string;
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

    // Increment coupon redemption count atomically if a coupon was applied
    if (params.couponCode) {
      const cpn = this.state.coupons.find(
        (c) => c.code.toUpperCase() === params.couponCode!.trim().toUpperCase(),
      );
      if (cpn) {
        cpn.usedCount += 1;
      }
    }

    const payment: PaymentRecord = {
      id: `pay_${crypto.randomUUID().slice(0, 10)}`,
      reference: params.reference,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      originalAmountNgn: params.originalAmountNgn ?? this.getBaseCheckoutAmountNgn(),
      amountNgn: params.amountNgn,
      couponCode: params.couponCode || undefined,
      currency: 'NGN',
      status: 'verified',
      provider: 'paystack',
      note: params.couponCode
        ? `Verified via Paystack (Coupon: ${params.couponCode})`
        : 'Verified via Paystack server API',
      verifiedAt: new Date().toISOString(),
    };

    user.hasPremiumAccess = true;
    user.accessSource = 'paystack';
    user.accessNote = params.couponCode
      ? `Paystack Verified · Coupon ${params.couponCode}`
      : `Paystack Ref: ${params.reference}`;
    this.state.payments.unshift(payment);
    if (params.couponCode) {
      this.logCouponUsage({
        couponCode: params.couponCode,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        originalPriceNgn: payment.originalAmountNgn ?? this.getBaseCheckoutAmountNgn(),
        finalPriceNgn: payment.amountNgn,
        status: 'redeemed',
      });
    } else {
      this.saveState();
    }
    void syncRowToSupabase('payments', {
      id: payment.id,
      reference: payment.reference,
      user_id: payment.userId,
      user_name: payment.userName,
      user_email: payment.userEmail,
      original_amount_ngn: payment.originalAmountNgn,
      amount_ngn: payment.amountNgn,
      coupon_code: payment.couponCode ?? null,
      currency: payment.currency,
      status: payment.status,
      provider: payment.provider,
      note: payment.note,
    });
    return { user: this.toPublicUser(user), payment };
  }

  // ---- ADMIN METHODS ----

  public getAdminOverview() {
    return {
      modules: structuredClone(this.state.modules).sort((a, b) => a.number - b.number),
      projects: structuredClone(this.state.projects),
      promptLibrary: structuredClone(this.state.promptLibrary),
      pricing: { ...this.state.pricing },
      coupons: structuredClone(this.state.coupons),
      couponUsageLogs: structuredClone(this.state.couponUsageLogs || []),
      students: this.state.users.map((u) => this.toPublicUser(u)),
      payments: structuredClone(this.state.payments),
      certificates: structuredClone(this.state.certificates || []),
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
    payload: {
      id?: string;
      lessonId?: string;
      title: string;
      creator: string;
      youtubeUrl: string;
      whatYouWillLearn: string;
    },
  ) {
    const mod = this.state.modules.find((m) => m.id === moduleId);
    if (!mod) throw new Error('Module not found.');
    const videoId = extractYoutubeId(payload.youtubeUrl);
    if (!videoId) {
      throw new Error('Please provide a valid YouTube watch or youtu.be video URL.');
    }
    const cleanLessonId =
      payload.lessonId && mod.lessons.some((l) => l.id === payload.lessonId)
        ? payload.lessonId
        : undefined;

    if (payload.id) {
      const existing = mod.videos.find((v) => v.id === payload.id);
      if (existing) {
        existing.lessonId = cleanLessonId;
        existing.title = payload.title;
        existing.creator = payload.creator;
        existing.youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
        existing.videoId = videoId;
        existing.whatYouWillLearn = payload.whatYouWillLearn;
        existing.verified = true;
        this.saveState();
        return { ...existing };
      }
    }

    const created = {
      id: `vid-${crypto.randomUUID().slice(0, 8)}`,
      moduleId,
      ...(cleanLessonId ? { lessonId: cleanLessonId } : {}),
      title: payload.title,
      creator: payload.creator,
      youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
      videoId,
      whatYouWillLearn: payload.whatYouWillLearn,
      verified: true,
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

  public upsertPromptTemplate(
    payload: Partial<PromptTemplate> & {
      title: string;
      prompt: string;
      tool: PromptTemplate['tool'];
      useCase: string;
    },
  ): PromptTemplate {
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
    user.accessNote = params.note?.trim() || (params.grant ? 'Manually granted by Isaac Ameh' : 'Access revoked');

    let payment: PaymentRecord | undefined;
    if (params.grant) {
      const amt = typeof params.amountNgn === 'number' && params.amountNgn >= 0 ? Math.round(params.amountNgn) : 10000;
      payment = {
        id: `pay_man_${crypto.randomUUID().slice(0, 8)}`,
        reference: `MANUAL-${Date.now().toString(36).toUpperCase()}`,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        originalAmountNgn: this.state.pricing.standardPriceNgn,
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
      workshopProgress: {},
      workshopSubmissions: {},
      loginCount: 0,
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
