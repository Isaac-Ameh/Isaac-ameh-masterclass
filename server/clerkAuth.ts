import { createClerkClient, verifyToken } from '@clerk/backend';

export interface VerifiedClerkIdentity {
  clerkUserId: string;
  email: string;
  emailVerified: boolean;
  name: string;
}

interface CachedClerkProfile {
  identity: VerifiedClerkIdentity;
  expiresAt: number;
}

const CLERK_PROFILE_CACHE_TTL_MS = 90_000;
const profileCache = new Map<string, CachedClerkProfile>();

export function getClerkPublishableKey(): string {
  const candidates = [
    process.env.VITE_CLERK_PUBLISHABLE_KEY,
    process.env.CLERK_PUBLISHABLE_KEY,
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  ];
  for (const raw of candidates) {
    const trimmed = (raw || '').trim();
    if (trimmed.startsWith('pk_')) {
      return trimmed;
    }
  }
  return '';
}

export function getClerkSecretKey(): string {
  const trimmed = (process.env.CLERK_SECRET_KEY || '').trim();
  return trimmed.startsWith('sk_') ? trimmed : '';
}

export function isClerkConfigured(): boolean {
  return Boolean(getClerkPublishableKey() && getClerkSecretKey());
}

/**
 * Cryptographically verifies a Clerk session JWT using CLERK_SECRET_KEY
 * and resolves the verified Clerk user profile (email + name).
 */
export async function verifyClerkBearerToken(token: string | null): Promise<VerifiedClerkIdentity | null> {
  if (!token || !token.includes('.')) {
    return null;
  }

  const secretKey = getClerkSecretKey();
  if (!secretKey) {
    return null;
  }

  try {
    const payload = await verifyToken(token, { secretKey });
    const clerkUserId = typeof payload.sub === 'string' ? payload.sub.trim() : '';
    if (!clerkUserId) {
      return null;
    }

    const cached = profileCache.get(clerkUserId);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.identity;
    }

    const clerk = createClerkClient({ secretKey });
    const clerkUser = await clerk.users.getUser(clerkUserId);

    const primaryEmailObj =
      clerkUser.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId) ||
      clerkUser.emailAddresses[0];

    const email = (primaryEmailObj?.emailAddress || '').trim().toLowerCase();
    if (!email) {
      return null;
    }

    const emailVerified = primaryEmailObj?.verification?.status === 'verified';
    const combinedName = [clerkUser.firstName, clerkUser.lastName]
      .filter((part): part is string => Boolean(part && part.trim()))
      .join(' ')
      .trim();

    const fallbackName = (clerkUser.username || email.split('@')[0] || 'Student').trim();
    const name = (combinedName || fallbackName).slice(0, 100);

    const identity: VerifiedClerkIdentity = {
      clerkUserId,
      email,
      emailVerified,
      name,
    };

    profileCache.set(clerkUserId, {
      identity,
      expiresAt: Date.now() + CLERK_PROFILE_CACHE_TTL_MS,
    });

    return identity;
  } catch {
    return null;
  }
}
