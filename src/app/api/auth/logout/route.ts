import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, getAdminSession, revokeServerSession } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  const session = await getAdminSession();

  if (token) {
    await revokeServerSession(token);
  }
  if (session) {
    await recordAuditLog({
      actorEmail: session.email,
      action: 'logout',
      resource: 'auth',
      severity: 'info',
    });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
