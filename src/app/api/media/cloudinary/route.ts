import { NextRequest, NextResponse } from 'next/server';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { requireAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { MediaAsset } from '@/models/MediaAsset';
import { recordAuditLog } from '@/lib/audit';
import {
  getCloudinarySignature,
  isCloudinaryConfigured,
  listCloudinaryResources,
  uploadLocalFileToCloudinary,
} from '@/lib/media';

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

async function collectLocalImages(dir: string, root: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectLocalImages(full, root)));
    } else if (IMAGE_EXTS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  const configured = isCloudinaryConfigured();
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || '';
  if (!configured) {
    return NextResponse.json(
      { configured: false, cloudName: '', resources: [], error: 'Cloudinary env vars not configured' },
      { status: 200 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    if (action === 'signature') {
      const folder = searchParams.get('folder') || 'portfolio-cms';
      const sig = getCloudinarySignature(folder);
      return NextResponse.json({ configured: true, ...sig });
    }

    const resources = await listCloudinaryResources(60);
    return NextResponse.json({
      configured: true,
      cloudName,
      resources,
    });
  } catch (error) {
    return NextResponse.json(
      {
        configured: true,
        cloudName,
        resources: [],
        error: error instanceof Error ? error.message : 'Failed to query Cloudinary API',
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: 'Cloudinary is not configured in .env.local' },
      { status: 400 }
    );
  }

  try {
    const body = (await req.json().catch(() => ({}))) as { action?: string };
    const action = body.action || 'import';
    await connectDB();

    if (action === 'sync-local') {
      const imagesRoot = path.join(process.cwd(), 'public', 'images');
      const files = await collectLocalImages(imagesRoot, imagesRoot);
      let uploadedCount = 0;
      const synced: Array<{ filename: string; url: string }> = [];

      for (const filePath of files) {
        const rel = path.relative(imagesRoot, filePath).replace(/\\/g, '/');
        const publicId = `local-${rel.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9-_/]/g, '-')}`;
        const uploaded = await uploadLocalFileToCloudinary(
          filePath,
          'portfolio-cms/site-assets',
          publicId
        );

        await MediaAsset.findOneAndUpdate(
          { publicId: uploaded.publicId },
          {
            $set: {
              ...uploaded,
              folder: 'portfolio-cms/site-assets',
              category: rel.includes('projects') ? 'Projects' : 'Site Assets',
              tags: ['synced-local', rel.split('/')[0] || 'asset'],
            },
          },
          { upsert: true, new: true }
        );
        uploadedCount++;
        synced.push({ filename: rel, url: uploaded.url });
      }

      await recordAuditLog({
        actorEmail: auth.session.email,
        action: 'sync_local_to_cloudinary',
        resource: 'media',
        details: `Synced ${uploadedCount} local images to Cloudinary`,
      });

      return NextResponse.json({
        ok: true,
        uploadedCount,
        synced,
      });
    }

    // Default: import existing resources from console.cloudinary.com into MongoDB MediaAsset
    const resources = await listCloudinaryResources(80);
    let importedCount = 0;

    for (const r of resources) {
      const existing = await MediaAsset.findOne({ publicId: r.public_id }).lean();
      if (!existing) {
        const filename = `${r.public_id.split('/').pop() || r.public_id}.${r.format || 'jpg'}`;
        await MediaAsset.create({
          filename,
          url: r.secure_url,
          publicId: r.public_id,
          provider: 'cloudinary',
          folder: r.public_id.includes('/') ? r.public_id.split('/').slice(0, -1).join('/') : 'cloudinary',
          category: 'Cloudinary Import',
          mimeType: `${r.resource_type || 'image'}/${r.format || 'jpeg'}`,
          format: r.format || 'jpg',
          resourceType: r.resource_type || 'image',
          accessMode: 'public',
          width: r.width || 0,
          height: r.height || 0,
          sizeBytes: r.bytes || 0,
          tags: ['cloudinary-sync'],
        });
        importedCount++;
      }
    }

    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'import_from_cloudinary',
      resource: 'media',
      details: `Imported ${importedCount} assets from console.cloudinary.com`,
    });

    return NextResponse.json({
      ok: true,
      totalOnCloudinary: resources.length,
      importedCount,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Cloudinary sync failed' },
      { status: 500 }
    );
  }
}
