import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { connectDB, isMongoConfigured } from './mongodb';
import { AdminSession } from '@/models/AdminSession';

export const AUTH_COOKIE_NAME = 'cms_admin_session';

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: 'superadmin' | 'editor';
  tokenId?: string;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET || 'dev-only-insecure-secret-change-in-production';
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecret());
}

export async function createServerSession(
  user: Omit<SessionPayload, 'tokenId'>,
  ipAddress = '',
  userAgent = ''
): Promise<string> {
  const tokenId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  if (isMongoConfigured()) {
    await connectDB();
    await AdminSession.create({
      userId: user.userId,
      tokenId,
      ipAddress,
      userAgent: userAgent.slice(0, 240),
      expiresAt,
      revoked: false,
    });
  }

  return signSessionToken({ ...user, tokenId });
}

export async function revokeServerSession(token: string): Promise<void> {
  const verified = await verifySessionToken(token);
  if (!verified?.tokenId || !isMongoConfigured()) return;
  try {
    await connectDB();
    await AdminSession.updateOne({ tokenId: verified.tokenId }, { revoked: true });
  } catch {
    // Ignore revoke failure on logout
  }
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      name: String(payload.name),
      role: (payload.role as 'superadmin' | 'editor') || 'editor',
      tokenId: payload.tokenId ? String(payload.tokenId) : undefined,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;

  const parsed = await verifySessionToken(token);
  if (!parsed) return null;

  // Verify against MongoDB AdminSession when tokenId is present
  if (parsed.tokenId && isMongoConfigured()) {
    try {
      await connectDB();
      const dbSession = await AdminSession.findOne({
        tokenId: parsed.tokenId,
        revoked: false,
        expiresAt: { $gt: new Date() },
      }).lean();
      if (!dbSession) return null;
    } catch {
      return null;
    }
  }

  return parsed;
}

export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function requireAdmin(
  allowedRoles: Array<'superadmin' | 'editor'> = ['superadmin', 'editor']
): Promise<{ session: SessionPayload } | { error: NextResponse }> {
  const session = await getAdminSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }
  if (!allowedRoles.includes(session.role)) {
    return {
      error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    };
  }
  return { session };
}
