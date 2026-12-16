import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { MediaAsset } from '@/models/MediaAsset';
import { requireAdmin } from '@/lib/auth';
import { deleteCloudinaryAsset } from '@/lib/media';
import { recordAuditLog } from '@/lib/audit';

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const { id } = await context.params;
    const asset = await MediaAsset.findByIdAndDelete(id);
    if (!asset) {
      return NextResponse.json({ error: 'Media asset not found' }, { status: 404 });
    }

    if (asset.provider === 'cloudinary' && asset.publicId) {
      await deleteCloudinaryAsset(asset.publicId);
    }

    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'delete_media',
      resource: 'media',
      resourceId: id,
      details: asset.filename,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to delete media' },
      { status: 400 }
    );
  }
}
