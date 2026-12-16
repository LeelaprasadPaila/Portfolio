import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/mongodb';
import { HomepageSection } from '@/models/HomepageSection';
import { requireAdmin } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const experienceId = searchParams.get('experienceId');
    const query = experienceId ? { experienceId } : {};
    const items = await HomepageSection.find(query).sort({ experienceId: 1, order: 1 }).lean();
    return NextResponse.json({ items });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load homepage sections' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = await req.json();
    const created = await HomepageSection.create(body);
    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'create',
      resource: 'homepage_section',
      resourceId: String(created._id),
      details: `${created.experienceId}:${created.sectionKey}`,
    });
    revalidatePath('/', 'layout');
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create section' },
      { status: 400 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = await req.json();
    if (!body._id) {
      return NextResponse.json({ error: '_id is required' }, { status: 400 });
    }
    const updated = await HomepageSection.findByIdAndUpdate(body._id, body, { new: true });
    revalidatePath('/', 'layout');
    return NextResponse.json({ item: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update section' },
      { status: 400 }
    );
  }
}
