import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { MediaAsset } from '@/models/MediaAsset';
import { requireAdmin } from '@/lib/auth';
import { uploadMediaFile } from '@/lib/media';
import { recordAuditLog } from '@/lib/audit';

export async function GET(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const q = searchParams.get('q');

    const query: Record<string, unknown> = {};
    if (category && category !== 'All') query.category = category;
    if (q) {
      query.$or = [
        { filename: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } },
      ];
    }

    const items = await MediaAsset.find(query).sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json({ items });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load media library' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const altText = String(formData.get('altText') || '');
    const folder = String(formData.get('folder') || 'portfolio-cms');
    const category = String(formData.get('category') || 'General');
    const accessMode =
      formData.get('accessMode') === 'authenticated' ? 'authenticated' : 'public';
    const tags = String(formData.get('tags') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'File is required' }, { status: 400 });
    }

    const uploaded = await uploadMediaFile(file, folder, accessMode);
    await connectDB();

    const asset = await MediaAsset.create({
      ...uploaded,
      folder,
      category,
      tags,
      altText,
    });

    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'upload_media',
      resource: 'media',
      resourceId: String(asset._id),
      details: `${uploaded.filename} (${uploaded.provider})`,
    });

    return NextResponse.json({ item: asset, url: uploaded.url }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Media upload failed' },
      { status: 400 }
    );
  }
}
