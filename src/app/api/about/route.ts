import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { About } from '@/models/About';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const about = await About.findOne().lean();
    return NextResponse.json({ about });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load about content' },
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
    let about = await About.findOne();
    if (!about) {
      about = await About.create(body);
    } else {
      Object.assign(about, body);
      await about.save();
    }
    revalidatePath('/about');
    return NextResponse.json({ about });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update about content' },
      { status: 400 }
    );
  }
}
