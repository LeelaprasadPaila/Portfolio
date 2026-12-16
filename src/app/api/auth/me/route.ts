import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import { AdminUser } from '@/models/AdminUser';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  return NextResponse.json({ user: auth.session });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = await req.json();
    const update: Record<string, unknown> = {};
    if (body.name) update.name = String(body.name).trim();
    if (body.newPassword && String(body.newPassword).length >= 6) {
      update.passwordHash = await bcrypt.hash(String(body.newPassword), 12);
    }

    const updated = await AdminUser.findByIdAndUpdate(auth.session.userId, update, {
      new: true,
      select: 'email name role',
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update profile' },
      { status: 400 }
    );
  }
}
