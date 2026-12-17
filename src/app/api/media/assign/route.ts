import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { MediaAsset } from '@/models/MediaAsset';
import { Project } from '@/models/Project';
import { Certification } from '@/models/Certification';
import { GalleryImage } from '@/models/Gallery';
import { recordAuditLog } from '@/lib/audit';
import { slugify } from '@/lib/validations/schemas';

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const body = (await req.json()) as {
      mediaId?: string;
      target?: 'projects' | 'certifications' | 'gallery';
      title?: string;
      subtitle?: string;
      category?: string;
    };

    if (!body.mediaId || !body.target) {
      return NextResponse.json(
        { error: 'mediaId and target collection are required' },
        { status: 400 }
      );
    }

    const asset = await MediaAsset.findById(body.mediaId).lean<{
      _id: unknown;
      filename: string;
      url: string;
      altText?: string;
    } | null>();
    if (!asset) {
      return NextResponse.json({ error: 'Media asset not found' }, { status: 404 });
    }

    const cleanTitle =
      (body.title || asset.filename.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')).trim();

    if (body.target === 'projects') {
      const slug = `${slugify(cleanTitle)}-${Date.now().toString(36).slice(-4)}`;
      const created = await Project.create({
        title: cleanTitle,
        slug,
        category: body.category || 'Engineering',
        shortDescription: body.subtitle || asset.altText || 'Project showcase asset',
        description: body.subtitle || asset.altText || 'Project created from Media Library.',
        coverImageUrl: asset.url,
        status: 'published',
        sortOrder: 10,
      });
      await MediaAsset.updateOne({ _id: asset._id }, { $set: { category: 'Projects' } });
      ['/', '/portfolio', '/professional', '/business'].forEach((p) => revalidatePath(p));
      await recordAuditLog({
        actorEmail: auth.session.email,
        action: 'assign_media_to_project',
        resource: 'projects',
        resourceId: String(created._id),
        details: `${cleanTitle} -> ${asset.url}`,
      });
      return NextResponse.json({ ok: true, target: 'projects', item: created });
    }

    if (body.target === 'certifications') {
      const created = await Certification.create({
        title: cleanTitle,
        issuer: body.subtitle || 'Verified Issuer',
        category: body.category || 'General',
        issueDate: String(new Date().getFullYear()),
        imageUrl: asset.url,
        description: asset.altText || '',
        status: 'published',
        sortOrder: 10,
      });
      await MediaAsset.updateOne({ _id: asset._id }, { $set: { category: 'Certificates' } });
      ['/', '/certifications', '/professional', '/business'].forEach((p) => revalidatePath(p));
      await recordAuditLog({
        actorEmail: auth.session.email,
        action: 'assign_media_to_certification',
        resource: 'certifications',
        resourceId: String(created._id),
        details: `${cleanTitle} -> ${asset.url}`,
      });
      return NextResponse.json({ ok: true, target: 'certifications', item: created });
    }

    const created = await GalleryImage.create({
      title: cleanTitle,
      caption: body.subtitle || asset.altText || '',
      category: body.category || 'Photography',
      imageUrl: asset.url,
      status: 'published',
      sortOrder: 10,
    });
    await MediaAsset.updateOne({ _id: asset._id }, { $set: { category: 'Gallery' } });
    ['/', '/gallery', '/personal', '/travel'].forEach((p) => revalidatePath(p));
    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'assign_media_to_gallery',
      resource: 'gallery',
      resourceId: String(created._id),
      details: `${cleanTitle} -> ${asset.url}`,
    });
    return NextResponse.json({ ok: true, target: 'gallery', item: created });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to assign media to MongoDB' },
      { status: 400 }
    );
  }
}
