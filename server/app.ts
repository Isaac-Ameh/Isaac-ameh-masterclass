import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import type { Express, NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { isClerkConfigured, verifyClerkBearerToken } from './clerkAuth.ts';
import { academyStore, extractYoutubeId, UPLOADS_DIR } from './store.ts';
import { INSTRUCTOR_ADMIN_EMAIL, MASTERCLASS_NAME } from '../src/data/courseSeed.ts';
import type { Coupon, UserProfile } from '../src/types/course.ts';

dotenv.config();

interface AuthedRequest extends Request {
  user?: UserProfile | null;
  token?: string | null;
}

const SESSION_COOKIE_NAME = 'iam_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  const match = header.match(/^Bearer\s+([a-zA-Z0-9._-]+)$/);
  return match ? match[1] : null;
}

function extractCookieToken(req: Request): string | null {
  const raw = req.headers.cookie;
  if (!raw || typeof raw !== 'string') return null;
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const name = part.slice(0, idx).trim();
    if (name === SESSION_COOKIE_NAME) {
      const val = part.slice(idx + 1).trim();
      return /^[a-zA-Z0-9._-]+$/.test(val) ? val : null;
    }
  }
  return null;
}

function isSecureRequest(req: Request): boolean {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return req.secure || proto === 'https';
}

function setSessionCookie(req: Request, res: Response, token: string) {
  const secure = isSecureRequest(req);
  const flags = secure
    ? `HttpOnly; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}; SameSite=None; Secure; Partitioned`
    : `HttpOnly; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}; SameSite=Lax`;
  res.setHeader('Set-Cookie', `${SESSION_COOKIE_NAME}=${token}; ${flags}`);
}

function clearSessionCookie(req: Request, res: Response) {
  const secure = isSecureRequest(req);
  const flags = secure
    ? 'HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure; Partitioned'
    : 'HttpOnly; Path=/; Max-Age=0; SameSite=Lax';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE_NAME}=; ${flags}`);
}

function isSafeCookieMutation(req: Request): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return true;
  if (req.headers['x-requested-with']) return true;
  const origin = req.headers.origin;
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
  if (!origin || !host) return true;
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

async function attachUser(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const bearerToken = extractBearerToken(req);
    const cookieToken = extractCookieToken(req);

    if (!bearerToken && cookieToken && !isSafeCookieMutation(req)) {
      res.status(403).json({ error: 'Cross-site request rejected.' });
      return;
    }

    const token = bearerToken || cookieToken;
    req.token = token;

    let user = academyStore.getUserByToken(token);
    if (!user && bearerToken && bearerToken.includes('.') && isClerkConfigured()) {
      const verified = await verifyClerkBearerToken(bearerToken);
      if (verified) {
        user = academyStore.syncClerkUser(verified);
      }
    }

    req.user = user;
  } catch {
    req.user = null;
  }
  next();
}

function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({ error: 'Please sign in to access Isaac Ameh Masterclass lessons and workspaces.' });
    return;
  }
  next();
}

function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({ error: 'Instructor admin sign-in is required.' });
    return;
  }
  if (req.user.role !== 'admin') {
    res.status(403).json({ error: `Instructor privileges (${INSTRUCTOR_ADMIN_EMAIL}) are required for this action.` });
    return;
  }
  next();
}

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.trim().length <= 160;
}

export function createApiApp(): Express {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '4mb' }));
  app.use(attachUser);

  // ---- PUBLIC COURSE & AUTH ROUTES ----

  app.get('/api/course/public', (req: AuthedRequest, res: Response) => {
    const data = academyStore.getPublicCourseData(req.user ?? null);
    res.json(data);
  });

  // Strict Sign-In Gate: ALL lessons require an authenticated student or instructor session
  app.get('/api/lessons/:lessonId', requireAuth, (req: AuthedRequest, res: Response) => {
    const lessonId = String(req.params.lessonId || '').trim();
    if (!lessonId || lessonId.length > 80) {
      res.status(400).json({ error: 'Invalid lesson ID.' });
      return;
    }
    const lesson = academyStore.getLessonForUser(lessonId, req.user!);
    if (!lesson) {
      res.status(404).json({ error: 'Lesson not found.' });
      return;
    }
    if (!lesson.locked) {
      academyStore.setLastLesson(req.user!.id, lesson.id);
    }
    res.json({ lesson });
  });

  app.get('/api/auth/me', (req: AuthedRequest, res: Response) => {
    res.json({
      user: req.user ?? null,
      adminClaimed: academyStore.isAdminConfigured(),
      envAdminConfigured: academyStore.isEnvAdminConfigured(),
      adminEmail: INSTRUCTOR_ADMIN_EMAIL,
    });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const { name, email, password } = req.body ?? {};
    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
      res.status(400).json({ error: 'Please enter your full name (2–100 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }
    try {
      const result = academyStore.registerStudent(name, email, password);
      setSessionCookie(req, res, result.token);
      res.status(201).json(result);
    } catch (err) {
      res.status(409).json({ error: err instanceof Error ? err.message : 'Unable to register.' });
    }
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || typeof password !== 'string' || !password) {
      res.status(400).json({ error: 'Please enter your email and password.' });
      return;
    }
    const result = academyStore.loginStudent(email, password);
    if (!result) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }
    setSessionCookie(req, res, result.token);
    res.json(result);
  });

  app.post('/api/auth/admin-claim', (req: Request, res: Response) => {
    const { email, name, password } = req.body ?? {};
    if (academyStore.isAdminConfigured()) {
      res.status(409).json({ error: 'Instructor admin access is already configured. Please sign in.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: `Please enter the instructor email (${INSTRUCTOR_ADMIN_EMAIL}).` });
      return;
    }
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Instructor password must be at least 8 characters long.' });
      return;
    }
    try {
      const result = academyStore.claimFirstAdmin(email, typeof name === 'string' ? name : 'Isaac Ameh', password);
      setSessionCookie(req, res, result.token);
      res.status(201).json(result);
    } catch (err) {
      res.status(403).json({ error: err instanceof Error ? err.message : 'Unable to claim instructor access.' });
    }
  });

  app.post('/api/auth/admin-login', (req: Request, res: Response) => {
    const { passcode, email } = req.body ?? {};
    if (typeof passcode !== 'string' || !passcode.trim()) {
      res.status(400).json({ error: 'Please enter your instructor password.' });
      return;
    }
    const result = academyStore.loginAdmin(passcode, typeof email === 'string' ? email : INSTRUCTOR_ADMIN_EMAIL);
    if (!result) {
      res.status(401).json({ error: `Invalid instructor credentials for ${INSTRUCTOR_ADMIN_EMAIL}.` });
      return;
    }
    setSessionCookie(req, res, result.token);
    res.json(result);
  });

  app.post('/api/auth/logout', (req: AuthedRequest, res: Response) => {
    academyStore.revokeSession(req.token ?? null);
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });

  // ---- STUDENT PROGRESS ROUTES ----

  app.post('/api/progress/toggle', requireAuth, (req: AuthedRequest, res: Response) => {
    const { lessonId } = req.body ?? {};
    if (typeof lessonId !== 'string' || !lessonId.trim()) {
      res.status(400).json({ error: 'lessonId is required.' });
      return;
    }
    try {
      const updated = academyStore.toggleLessonProgress(req.user!.id, lessonId.trim());
      if (!updated) {
        res.status(404).json({ error: 'Lesson not found.' });
        return;
      }
      res.json({ user: updated });
    } catch (err) {
      res.status(403).json({ error: err instanceof Error ? err.message : 'Unable to update progress.' });
    }
  });

  app.post('/api/progress/project', requireAuth, (req: AuthedRequest, res: Response) => {
    const { projectId, checkIndex } = req.body ?? {};
    if (typeof projectId !== 'string' || typeof checkIndex !== 'number' || !Number.isInteger(checkIndex)) {
      res.status(400).json({ error: 'Valid projectId and checkIndex are required.' });
      return;
    }
    const updated = academyStore.toggleProjectCheckItem(req.user!.id, projectId, checkIndex);
    if (!updated) {
      res.status(404).json({ error: 'Project checklist item not found.' });
      return;
    }
    res.json({ user: updated });
  });

  app.post('/api/progress/workshop-step', requireAuth, (req: AuthedRequest, res: Response) => {
    const { lessonId, stepKey } = req.body ?? {};
    if (typeof lessonId !== 'string' || !lessonId.trim() || typeof stepKey !== 'string' || !stepKey.trim()) {
      res.status(400).json({ error: 'Valid lessonId and stepKey are required.' });
      return;
    }
    try {
      const updated = academyStore.toggleWorkshopStep(req.user!.id, lessonId.trim(), stepKey.trim());
      if (!updated) {
        res.status(404).json({ error: 'Workshop lesson not found.' });
        return;
      }
      res.json({ user: updated });
    } catch (err) {
      res.status(403).json({ error: err instanceof Error ? err.message : 'Unable to save workshop progress.' });
    }
  });

  app.post('/api/progress/workshop-submission', requireAuth, (req: AuthedRequest, res: Response) => {
    const { lessonId, liveUrl, notes, brandName, location, signatureOffer, designMood, customTaste } =
      req.body ?? {};
    if (typeof lessonId !== 'string' || !lessonId.trim()) {
      res.status(400).json({ error: 'lessonId is required.' });
      return;
    }
    try {
      const allowedMoods = ['dark-luxury', 'warm-editorial', 'crisp-minimal', 'bold-vibrant'] as const;
      const safeMood =
        typeof designMood === 'string' && (allowedMoods as readonly string[]).includes(designMood)
          ? (designMood as 'dark-luxury' | 'warm-editorial' | 'crisp-minimal' | 'bold-vibrant')
          : 'dark-luxury';

      const updated = academyStore.saveWorkshopSubmission(req.user!.id, lessonId.trim(), {
        liveUrl: typeof liveUrl === 'string' ? liveUrl : '',
        notes: typeof notes === 'string' ? notes : '',
        brandName: typeof brandName === 'string' ? brandName : '',
        location: typeof location === 'string' ? location : '',
        signatureOffer: typeof signatureOffer === 'string' ? signatureOffer : '',
        designMood: safeMood,
        customTaste: typeof customTaste === 'string' ? customTaste : '',
      });
      if (!updated) {
        res.status(404).json({ error: 'Workshop lesson not found.' });
        return;
      }
      res.json({ user: updated });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to save workshop submission.' });
    }
  });

  // ---- CERTIFICATE OF COMPLETION & PUBLIC VERIFICATION ROUTES ----

  app.get('/api/certificates/me', requireAuth, (req: AuthedRequest, res: Response) => {
    const status = academyStore.getCertificateStatusForUser(req.user!.id);
    res.json(status);
  });

  app.post('/api/certificates/claim', requireAuth, (req: AuthedRequest, res: Response) => {
    const recipientName =
      typeof req.body?.recipientName === 'string' ? req.body.recipientName.trim() : undefined;
    if (recipientName !== undefined && (recipientName.length < 2 || recipientName.length > 100)) {
      res.status(400).json({ error: 'Display name on certificate must be 2–100 characters.' });
      return;
    }
    const eligibility = academyStore.getCertificateEligibility(req.user!.id);
    if (!eligibility.eligible) {
      res.status(403).json({
        error:
          'Complete 100% of lessons and submit your live Portfolio URL in Module 9 to unlock your Certificate of Completion.',
        eligibility,
      });
      return;
    }
    const certificate = academyStore.evaluateAndIssueCertificate(req.user!.id, { recipientName });
    res.json({ eligibility, certificate });
  });

  // Public verification route — zero authentication required so clients/employers can verify
  app.get('/api/certificates/verify/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').trim();
    if (!code || !/^[a-zA-Z0-9-]{6,40}$/.test(code)) {
      res.status(400).json({ error: 'Please enter a valid Certificate Verification ID (e.g. IAM-2026-XXXXXX).' });
      return;
    }
    const cert = academyStore.verifyCertificateByCode(code);
    if (!cert) {
      res.status(404).json({
        verified: false,
        error: 'No certificate matches this Verification ID.',
      });
      return;
    }
    res.json({
      verified: !cert.revoked,
      certificate: cert,
    });
  });

  // ---- SERVER-AUTHORITATIVE COUPON & PAYSTACK PAYMENT ROUTES ----

  app.post('/api/coupons/validate', (req: AuthedRequest, res: Response) => {
    const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
    try {
      const coupon = academyStore.validateCoupon(code);
      if (req.user) {
        academyStore.logCouponUsage({
          couponCode: coupon.code,
          userId: req.user.id,
          userName: req.user.name,
          userEmail: req.user.email,
          originalPriceNgn: coupon.originalPriceNgn,
          finalPriceNgn: coupon.finalPriceNgn,
          status: 'applied',
        });
      }
      res.json({ coupon });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Invalid coupon code.' });
    }
  });

  app.post('/api/payments/initialize', requireAuth, async (req: AuthedRequest, res: Response) => {
    const user = req.user!;
    if (user.hasPremiumAccess) {
      res.status(400).json({ error: 'Your account already has full premium masterclass access.' });
      return;
    }

    const rawCoupon = typeof req.body?.couponCode === 'string' ? req.body.couponCode.trim() : '';
    const originalAmountNgn = academyStore.getBaseCheckoutAmountNgn();
    let amountNgn = originalAmountNgn;
    let appliedCouponCode: string | undefined;

    if (rawCoupon) {
      try {
        const validated = academyStore.validateCoupon(rawCoupon);
        amountNgn = validated.finalPriceNgn;
        appliedCouponCode = validated.code;
        academyStore.logCouponUsage({
          couponCode: validated.code,
          userId: user.id,
          userName: user.name,
          userEmail: user.email,
          originalPriceNgn: validated.originalPriceNgn,
          finalPriceNgn: validated.finalPriceNgn,
          status: 'applied',
        });
      } catch (err) {
        res.status(400).json({ error: err instanceof Error ? err.message : 'Invalid coupon code.' });
        return;
      }
    }

    // If a valid 100%-off instructor coupon drops total to ₦0, grant access immediately on server
    if (amountNgn === 0 && appliedCouponCode) {
      const reference = `IAM-FREE-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const result = academyStore.recordVerifiedPaystackPayment({
        reference,
        userId: user.id,
        amountNgn: 0,
        originalAmountNgn,
        couponCode: appliedCouponCode,
      });
      res.json({
        instantUnlock: true,
        user: result.user,
        payment: result.payment,
        reference,
        amountNgn: 0,
        originalAmountNgn,
        couponCode: appliedCouponCode,
      });
      return;
    }

    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').trim();
    if (!secretKey) {
      res.status(503).json({
        error:
          'Online Paystack checkout is awaiting server configuration (PAYSTACK_SECRET_KEY). Add your Paystack secret key in your environment settings, or ask Isaac Ameh to grant manual access.',
        paystackConfigured: false,
        expectedAmountNgn: amountNgn,
        originalAmountNgn,
        couponCode: appliedCouponCode,
      });
      return;
    }

    const reference = `IAM-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const appUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');

    try {
      const psResponse = await fetch('https://api.paystack.co/transaction/initialize', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          amount: amountNgn * 100, // Paystack expects kobo
          currency: 'NGN',
          reference,
          callback_url: `${appUrl}/?paystack_ref=${encodeURIComponent(reference)}`,
          metadata: {
            userId: user.id,
            studentName: user.name,
            course: MASTERCLASS_NAME,
            couponCode: appliedCouponCode ?? '',
            originalAmountNgn,
          },
        }),
      });

      const psJson = (await psResponse.json()) as {
        status?: boolean;
        message?: string;
        data?: { authorization_url?: string; reference?: string };
      };

      if (!psResponse.ok || !psJson.status || !psJson.data?.authorization_url) {
        res.status(502).json({
          error: psJson.message || 'Unable to initialize Paystack transaction.',
        });
        return;
      }

      res.json({
        authorizationUrl: psJson.data.authorization_url,
        reference: psJson.data.reference || reference,
        amountNgn,
        originalAmountNgn,
        couponCode: appliedCouponCode,
      });
    } catch (err) {
      console.error('Paystack initialize error:', err);
      res.status(502).json({ error: 'Could not reach Paystack right now. Please try again.' });
    }
  });

  app.post('/api/payments/verify', requireAuth, async (req: AuthedRequest, res: Response) => {
    const user = req.user!;
    const reference = typeof req.body?.reference === 'string' ? req.body.reference.trim() : '';
    if (!reference || !/^[a-zA-Z0-9._-]{6,100}$/.test(reference)) {
      res.status(400).json({ error: 'Please provide a valid Paystack transaction reference.' });
      return;
    }

    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').trim();
    if (!secretKey) {
      res.status(503).json({
        error: 'Server Paystack verification is not configured yet (PAYSTACK_SECRET_KEY missing).',
      });
      return;
    }

    try {
      const psResponse = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
      });

      const psJson = (await psResponse.json()) as {
        status?: boolean;
        message?: string;
        data?: {
          status?: string;
          amount?: number;
          currency?: string;
          reference?: string;
          customer?: { email?: string };
          metadata?: { userId?: string; couponCode?: string; originalAmountNgn?: number };
        };
      };

      if (!psResponse.ok || !psJson.status || !psJson.data) {
        res.status(400).json({ error: psJson.message || 'Paystack could not verify this transaction reference.' });
        return;
      }

      const tx = psJson.data;
      const originalAmountNgn = academyStore.getBaseCheckoutAmountNgn();
      const rawAppliedCode =
        (typeof tx.metadata?.couponCode === 'string' && tx.metadata.couponCode.trim()) ||
        (typeof req.body?.couponCode === 'string' && req.body.couponCode.trim()) ||
        '';

      let expectedNgn = originalAmountNgn;
      let verifiedCouponCode: string | undefined;

      if (rawAppliedCode) {
        try {
          const validated = academyStore.validateCoupon(rawAppliedCode);
          expectedNgn = validated.finalPriceNgn;
          verifiedCouponCode = validated.code;
        } catch (err) {
          res.status(400).json({
            error: err instanceof Error ? err.message : 'The coupon attached to this transaction is no longer valid.',
          });
          return;
        }
      }

      const paidNgn = Math.round((tx.amount ?? 0) / 100);

      if (tx.status !== 'success') {
        res.status(402).json({ error: `Transaction status is "${tx.status || 'incomplete'}", not paid.` });
        return;
      }

      if ((tx.currency || '').toUpperCase() !== 'NGN') {
        res.status(400).json({ error: 'Invalid transaction currency. Expected NGN.' });
        return;
      }

      if (paidNgn < expectedNgn) {
        res.status(400).json({
          error: `Paid amount (₦${paidNgn.toLocaleString('en-NG')}) is below the required course fee (₦${expectedNgn.toLocaleString('en-NG')}).`,
        });
        return;
      }

      const metaUserId = tx.metadata?.userId;
      const customerEmail = (tx.customer?.email || '').toLowerCase();
      if (metaUserId && metaUserId !== user.id) {
        res.status(403).json({ error: 'This payment reference belongs to another student account.' });
        return;
      }
      if (!metaUserId && customerEmail && customerEmail !== user.email.toLowerCase()) {
        res.status(403).json({ error: 'Payment email does not match your signed-in account.' });
        return;
      }

      const result = academyStore.recordVerifiedPaystackPayment({
        reference: tx.reference || reference,
        userId: user.id,
        amountNgn: paidNgn,
        originalAmountNgn,
        couponCode: verifiedCouponCode,
      });

      res.json({ verified: true, user: result.user, payment: result.payment });
    } catch (err) {
      console.error('Paystack verify error:', err);
      res.status(502).json({ error: 'Unable to verify payment with Paystack right now.' });
    }
  });

  // ---- SECURE UPLOAD SERVING ----

  app.get('/api/uploads/:filename', (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(filename)) {
      res.status(400).json({ error: 'Invalid file name.' });
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const ext = path.extname(filename).toLowerCase();
    const mime =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    res.setHeader('Content-Type', mime);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(resolved);
  });

  // ---- ADMIN STUDIO ROUTES (ALL SERVER-PROTECTED FOR mularn622@gmail.com) ----

  app.get('/api/admin/overview', requireAdmin, (_req: AuthedRequest, res: Response) => {
    res.json(academyStore.getAdminOverview());
  });

  app.put('/api/admin/pricing', requireAdmin, (req: AuthedRequest, res: Response) => {
    const pricing = academyStore.updatePricing(req.body ?? {});
    res.json({ pricing });
  });

  // Admin Coupon CRUD
  app.post('/api/admin/coupons', requireAdmin, (req: AuthedRequest, res: Response) => {
    const { id, code, description, discountType, value, maxUses, expiresAt, active } = req.body ?? {};
    const allowedTypes: Coupon['discountType'][] = ['fixed_price', 'fixed_off', 'percent_off'];
    if (typeof code !== 'string' || !code.trim()) {
      res.status(400).json({ error: 'Coupon code is required.' });
      return;
    }
    if (!allowedTypes.includes(discountType)) {
      res.status(400).json({ error: 'Valid discountType (fixed_price, fixed_off, or percent_off) is required.' });
      return;
    }
    const numValue = Number(value);
    const numMaxUses = Number(maxUses ?? 0);
    if (!Number.isFinite(numValue) || numValue < 0) {
      res.status(400).json({ error: 'Discount value must be a non-negative number.' });
      return;
    }
    if (!Number.isFinite(numMaxUses) || numMaxUses < 0) {
      res.status(400).json({ error: 'Usage limit must be 0 (unlimited) or a positive integer.' });
      return;
    }
    try {
      const coupon = academyStore.upsertCoupon({
        id: typeof id === 'string' && id ? id : undefined,
        code,
        description: typeof description === 'string' ? description : '',
        discountType,
        value: numValue,
        maxUses: numMaxUses,
        expiresAt: typeof expiresAt === 'string' && expiresAt.trim() ? expiresAt.trim() : undefined,
        active: active !== false,
      });
      res.json({ coupon });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to save coupon.' });
    }
  });

  app.delete('/api/admin/coupons/:couponId', requireAdmin, (req: AuthedRequest, res: Response) => {
    const ok = academyStore.deleteCoupon(String(req.params.couponId || ''));
    if (!ok) {
      res.status(404).json({ error: 'Coupon not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Admin live YouTube oEmbed verifier (strictly allowlisted YouTube endpoint, zero SSRF)
  app.post('/api/admin/youtube-oembed', requireAdmin, async (req: AuthedRequest, res: Response) => {
    const rawUrl = typeof req.body?.youtubeUrl === 'string' ? req.body.youtubeUrl.trim() : '';
    const videoId = extractYoutubeId(rawUrl);
    if (!videoId) {
      res.status(400).json({ error: 'Please paste a valid youtube.com/watch?v= or youtu.be/ URL.' });
      return;
    }
    const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
    try {
      const oembedRes = await fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
      );
      if (!oembedRes.ok) {
        res.status(404).json({
          error: 'YouTube could not confirm this video is public and embeddable. Check the video ID and try again.',
        });
        return;
      }
      const data = (await oembedRes.json()) as { title?: string; author_name?: string };
      res.json({
        videoId,
        youtubeUrl: canonicalUrl,
        title: typeof data.title === 'string' ? data.title : '',
        creator: typeof data.author_name === 'string' ? data.author_name : '',
        verified: true,
      });
    } catch (err) {
      console.error('YouTube oEmbed verification failed:', err);
      res.status(502).json({ error: 'Could not reach YouTube oEmbed right now. Please try again.' });
    }
  });

  app.post('/api/admin/modules', requireAdmin, (req: AuthedRequest, res: Response) => {
    const { id, number, code, title, subtitle, description, learningObjectives } = req.body ?? {};
    if (typeof title !== 'string' || !title.trim() || typeof code !== 'string' || !code.trim()) {
      res.status(400).json({ error: 'Module code and title are required.' });
      return;
    }
    const mod = academyStore.upsertModule({
      id: typeof id === 'string' && id ? id : undefined,
      number: typeof number === 'number' ? number : 0,
      code: code.trim().slice(0, 40),
      title: title.trim().slice(0, 140),
      subtitle: typeof subtitle === 'string' ? subtitle.trim().slice(0, 220) : '',
      description: typeof description === 'string' ? description.trim().slice(0, 600) : '',
      learningObjectives: Array.isArray(learningObjectives)
        ? learningObjectives.filter((x): x is string => typeof x === 'string' && x.trim().length > 0).map((x) => x.trim())
        : [],
    });
    res.json({ module: mod });
  });

  app.delete('/api/admin/modules/:moduleId', requireAdmin, (req: AuthedRequest, res: Response) => {
    const ok = academyStore.deleteModule(String(req.params.moduleId || ''));
    if (!ok) {
      res.status(404).json({ error: 'Module not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/modules/:moduleId/lessons', requireAdmin, (req: AuthedRequest, res: Response) => {
    const moduleId = String(req.params.moduleId || '');
    const body = req.body ?? {};
    if (typeof body.title !== 'string' || !body.title.trim()) {
      res.status(400).json({ error: 'Lesson title is required.' });
      return;
    }
    try {
      const lesson = academyStore.upsertLesson(moduleId, {
        ...body,
        title: body.title.trim().slice(0, 160),
        description: typeof body.description === 'string' ? body.description.trim().slice(0, 500) : '',
      });
      res.json({ lesson });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to save lesson.' });
    }
  });

  app.delete('/api/admin/modules/:moduleId/lessons/:lessonId', requireAdmin, (req: AuthedRequest, res: Response) => {
    const ok = academyStore.deleteLesson(String(req.params.moduleId || ''), String(req.params.lessonId || ''));
    if (!ok) {
      res.status(404).json({ error: 'Lesson not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/modules/:moduleId/videos', requireAdmin, (req: AuthedRequest, res: Response) => {
    const moduleId = String(req.params.moduleId || '');
    const { id, lessonId, title, creator, youtubeUrl, whatYouWillLearn } = req.body ?? {};
    if (typeof title !== 'string' || !title.trim() || typeof youtubeUrl !== 'string' || !youtubeUrl.trim()) {
      res.status(400).json({ error: 'Video title and valid YouTube URL are required.' });
      return;
    }
    try {
      const video = academyStore.upsertVideo(moduleId, {
        id: typeof id === 'string' && id ? id : undefined,
        lessonId: typeof lessonId === 'string' && lessonId.trim() ? lessonId.trim() : undefined,
        title: title.trim().slice(0, 160),
        creator: typeof creator === 'string' && creator.trim() ? creator.trim().slice(0, 100) : 'YouTube Creator',
        youtubeUrl: youtubeUrl.trim(),
        whatYouWillLearn: typeof whatYouWillLearn === 'string' ? whatYouWillLearn.trim().slice(0, 400) : '',
      });
      res.json({ video });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to save video.' });
    }
  });

  app.delete('/api/admin/modules/:moduleId/videos/:videoId', requireAdmin, (req: AuthedRequest, res: Response) => {
    const ok = academyStore.deleteVideo(String(req.params.moduleId || ''), String(req.params.videoId || ''));
    if (!ok) {
      res.status(404).json({ error: 'Video not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/prompts', requireAdmin, (req: AuthedRequest, res: Response) => {
    const { id, title, tool, useCase, prompt } = req.body ?? {};
    const validTools = ['ChatGPT', 'Claude', 'Gemini', 'Google Stitch', 'Google AI Studio'];
    if (typeof title !== 'string' || !title.trim() || typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'Prompt title and template body are required.' });
      return;
    }
    const selectedTool = validTools.includes(tool) ? tool : 'ChatGPT';
    const saved = academyStore.upsertPromptTemplate({
      id: typeof id === 'string' && id ? id : undefined,
      title: title.trim().slice(0, 160),
      tool: selectedTool,
      useCase: typeof useCase === 'string' ? useCase.trim().slice(0, 300) : '',
      prompt: prompt.trim().slice(0, 4000),
    });
    res.json({ prompt: saved });
  });

  app.delete('/api/admin/prompts/:promptId', requireAdmin, (req: AuthedRequest, res: Response) => {
    const ok = academyStore.deletePromptTemplate(String(req.params.promptId || ''));
    if (!ok) {
      res.status(404).json({ error: 'Prompt template not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/upload-image', requireAdmin, (req: AuthedRequest, res: Response) => {
    const { dataUrl, caption } = req.body ?? {};
    if (typeof dataUrl !== 'string') {
      res.status(400).json({ error: 'Image data is required.' });
      return;
    }
    const match = dataUrl.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      res.status(400).json({ error: 'Only PNG, JPEG, or WebP images are supported.' });
      return;
    }
    const mime = match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > 2.5 * 1024 * 1024) {
      res.status(400).json({ error: 'Image must be smaller than 2.5 MB.' });
      return;
    }
    const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
    const safeFilename = `diagram_${crypto.randomUUID().replace(/-/g, '')}.${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, safeFilename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }
    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({
      diagram: {
        id: `img_${crypto.randomUUID().slice(0, 8)}`,
        url: `/api/uploads/${safeFilename}`,
        caption: typeof caption === 'string' && caption.trim() ? caption.trim().slice(0, 200) : 'Uploaded course diagram',
      },
    });
  });

  app.post('/api/admin/students/manual-enroll', requireAdmin, (req: AuthedRequest, res: Response) => {
    const { name, email, tempPassword, grantPremium, amountNgn, note } = req.body ?? {};
    if (typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Student name is required.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Valid student email is required.' });
      return;
    }
    if (typeof tempPassword !== 'string' || tempPassword.length < 8) {
      res.status(400).json({ error: 'Temporary password must be at least 8 characters.' });
      return;
    }
    const result = academyStore.createStudentAndGrant({
      name,
      email,
      tempPassword,
      grantPremium: grantPremium !== false,
      amountNgn: typeof amountNgn === 'number' ? amountNgn : 10000,
      note: typeof note === 'string' ? note : 'Manual enrolment by Isaac Ameh',
    });
    res.status(201).json(result);
  });

  app.post('/api/admin/students/:userId/access', requireAdmin, (req: AuthedRequest, res: Response) => {
    const userId = String(req.params.userId || '');
    const { grant, amountNgn, note } = req.body ?? {};
    try {
      const result = academyStore.grantOrRevokeStudentAccess({
        userId,
        grant: Boolean(grant),
        amountNgn: typeof amountNgn === 'number' ? amountNgn : undefined,
        note: typeof note === 'string' ? note : undefined,
      });
      res.json(result);
    } catch (err) {
      res.status(404).json({ error: err instanceof Error ? err.message : 'Student not found.' });
    }
  });

  app.post('/api/admin/certificates/issue', requireAdmin, (req: AuthedRequest, res: Response) => {
    const { userId, portfolioUrl, recipientName } = req.body ?? {};
    if (typeof userId !== 'string' || !userId.trim()) {
      res.status(400).json({ error: 'Student userId is required.' });
      return;
    }
    const cert = academyStore.evaluateAndIssueCertificate(userId.trim(), {
      forceIssue: true,
      portfolioUrl: typeof portfolioUrl === 'string' ? portfolioUrl.trim() : undefined,
      recipientName: typeof recipientName === 'string' ? recipientName.trim() : undefined,
    });
    if (!cert) {
      res.status(404).json({ error: 'Student not found.' });
      return;
    }
    res.status(201).json({ certificate: cert });
  });

  app.post('/api/admin/certificates/:certificateId/status', requireAdmin, (req: AuthedRequest, res: Response) => {
    const certificateId = String(req.params.certificateId || '');
    const { revoked, revokedReason } = req.body ?? {};
    const cert = academyStore.setCertificateRevokeStatus(
      certificateId,
      Boolean(revoked),
      typeof revokedReason === 'string' ? revokedReason : undefined,
    );
    if (!cert) {
      res.status(404).json({ error: 'Certificate not found.' });
      return;
    }
    res.json({ certificate: cert });
  });

  return app;
}
