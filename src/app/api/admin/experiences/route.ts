import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB, isMongoConfigured } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { ExperienceSettings } from '@/models/ExperienceSettings';
import { requireAdmin } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({
      settings: {
        defaultExperience: 'personal',
        availableExperiences: ['personal', 'professional', 'business', 'travel'],
        experiences: [],
      },
    });
  }
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const settings = await ExperienceSettings.findOne().lean();
    return NextResponse.json({ settings });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load experiences' },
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
    let doc = await ExperienceSettings.findOne();
    if (!doc) {
      doc = await ExperienceSettings.create(body);
    } else {
      Object.assign(doc, body);
      await doc.save();
    }

    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'update',
      resource: 'experience_settings',
      details: `Default experience: ${doc.defaultExperience}`,
    });

    revalidatePath('/', 'layout');
    return NextResponse.json({ settings: doc });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update experience settings' },
      { status: 400 }
    );
  }
}
