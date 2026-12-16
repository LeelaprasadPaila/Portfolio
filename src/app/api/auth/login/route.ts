import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { AdminUser } from '@/models/AdminUser';
import { AUTH_COOKIE_NAME, createServerSession, verifySameOrigin } from '@/lib/auth';
import { loginSchema } from '@/lib/validations/schemas';
import { checkRateLimit, resetRateLimit } from '@/lib/rateLimit';
import { recordAuditLog } from '@/lib/audit';

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'Invalid request origin' }, { status: 403 });
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const limit = checkRateLimit(`login:${ip}`, 5, 60_000, 15 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Try again in ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const json = await req.json();
    const parsed = loginSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid credentials' },
        { status: 400 }
      );
    }

    await connectDB();
    await ensureDatabaseSeeded();

    const email = parsed.data.email.toLowerCase();
    const user = await AdminUser.findOne({ email });
    if (!user) {
      await recordAuditLog({
        actorEmail: email,
        action: 'login_failed',
        resource: 'auth',
        ipAddress: ip,
        severity: 'warning',
        details: 'Unknown admin email',
      });
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!valid) {
      await recordAuditLog({
        actorEmail: email,
        action: 'login_failed',
        resource: 'auth',
        ipAddress: ip,
        severity: 'warning',
        details: 'Incorrect password',
      });
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    resetRateLimit(`login:${ip}`);
    user.lastLoginAt = new Date();
    await user.save();

    const token = await createServerSession(
      {
        userId: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
      },
      ip,
      req.headers.get('user-agent') || ''
    );

    await recordAuditLog({
      actorEmail: user.email,
      action: 'login_success',
      resource: 'auth',
      ipAddress: ip,
      severity: 'info',
    });

    const response = NextResponse.json({
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Authentication failed' },
      { status: 500 }
    );
  }
}
