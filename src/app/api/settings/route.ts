import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { SiteSettings } from '@/models/SiteSettings';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const settings = await SiteSettings.findOne().lean();
    return NextResponse.json({ settings });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = await req.json();
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create(body);
    } else {
      Object.assign(settings, body);
      await settings.save();
    }
    revalidatePath('/', 'layout');
    return NextResponse.json({ settings });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update settings' },
      { status: 400 }
    );
  }
}
