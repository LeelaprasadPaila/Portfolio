import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { MediaAsset } from '@/models/MediaAsset';
import { requireAdmin } from '@/lib/auth';
import { uploadMediaFile, deleteCloudinaryAsset } from '@/lib/media';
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

export async function DELETE(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = (await req.json().catch(() => ({}))) as { ids?: string[] };
    const ids = Array.isArray(body.ids) ? body.ids.filter(Boolean) : [];
    if (ids.length === 0) {
      return NextResponse.json({ error: 'No media IDs provided' }, { status: 400 });
    }

    const assets = await MediaAsset.find({ _id: { $in: ids } }).lean();
    for (const asset of assets) {
      if (asset.provider === 'cloudinary' && asset.publicId) {
        await deleteCloudinaryAsset(asset.publicId);
      }
    }

    const res = await MediaAsset.deleteMany({ _id: { $in: ids } });

    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'bulk_delete_media',
      resource: 'media',
      details: `Deleted ${res.deletedCount} media asset(s)`,
    });

    return NextResponse.json({ success: true, deletedCount: res.deletedCount });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Bulk delete failed' },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = (await req.json().catch(() => ({}))) as {
      ids?: string[];
      category?: string;
    };
    const ids = Array.isArray(body.ids) ? body.ids.filter(Boolean) : [];
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    if (ids.length === 0 || !category) {
      return NextResponse.json(
        { error: 'Both media IDs and target section category are required' },
        { status: 400 }
      );
    }

    const res = await MediaAsset.updateMany(
      { _id: { $in: ids } },
      { $set: { category } }
    );

    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'bulk_move_media',
      resource: 'media',
      details: `Moved ${res.modifiedCount} asset(s) to ${category}`,
    });

    return NextResponse.json({ success: true, modifiedCount: res.modifiedCount });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Bulk move failed' },
      { status: 400 }
    );
  }
}
