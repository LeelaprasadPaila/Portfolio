import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { HomeContent } from '@/models/HomeContent';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const home = await HomeContent.findOne().lean();
    return NextResponse.json({ home });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load home content' },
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
    let home = await HomeContent.findOne();
    if (!home) {
      home = await HomeContent.create(body);
    } else {
      Object.assign(home, body);
      await home.save();
    }
    revalidatePath('/');
    return NextResponse.json({ home });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update home content' },
      { status: 400 }
    );
  }
}
