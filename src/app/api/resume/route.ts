import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { Resume } from '@/models/Resume';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const resume = await Resume.findOne().lean();
    return NextResponse.json({ resume });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load resume' },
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
    let resume = await Resume.findOne();
    if (!resume) {
      resume = await Resume.create(body);
    } else {
      Object.assign(resume, body);
      await resume.save();
    }
    revalidatePath('/resume');
    return NextResponse.json({ resume });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update resume' },
      { status: 400 }
    );
  }
}
