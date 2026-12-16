import { v2 as cloudinary } from 'cloudinary';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'application/pdf',
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export interface UploadedMediaResult {
  url: string;
  publicId?: string;
  provider: 'cloudinary' | 'local';
  filename: string;
  mimeType: string;
  format?: string;
  resourceType?: string;
  accessMode: 'public' | 'authenticated';
  width?: number;
  height?: number;
  sizeBytes: number;
}

export async function uploadMediaFile(
  file: File,
  folder = 'portfolio-cms',
  accessMode: 'public' | 'authenticated' = 'public'
): Promise<UploadedMediaResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(`Unsupported file type: ${file.type || 'unknown'}`);
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File exceeds maximum 10 MB limit.');
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const safeBase = path
    .basename(file.name, path.extname(file.name))
    .replace(/[^a-zA-Z0-9-_]/g, '-')
    .slice(0, 48);
  const ext = path.extname(file.name) || '.bin';
  const uniqueName = `${safeBase}-${crypto.randomBytes(4).toString('hex')}${ext}`;

  if (isCloudinaryConfigured()) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    const dataUri = `data:${file.type};base64,${buffer.toString('base64')}`;
    const result = await cloudinary.uploader.upload(dataUri, {
      folder,
      public_id: `${safeBase}-${crypto.randomBytes(4).toString('hex')}`,
      resource_type: 'auto',
      type: accessMode === 'authenticated' ? 'authenticated' : 'upload',
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      provider: 'cloudinary',
      filename: file.name,
      mimeType: file.type,
      format: result.format,
      resourceType: result.resource_type,
      accessMode,
      width: result.width || 0,
      height: result.height || 0,
      sizeBytes: file.size,
    };
  }

  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(uploadsDir, { recursive: true });
  await writeFile(path.join(uploadsDir, uniqueName), buffer);

  return {
    url: `/uploads/${uniqueName}`,
    provider: 'local',
    filename: file.name,
    mimeType: file.type,
    format: ext.replace('.', ''),
    resourceType: file.type.startsWith('image/') ? 'image' : 'raw',
    accessMode,
    sizeBytes: file.size,
  };
}

export async function deleteCloudinaryAsset(publicId: string): Promise<void> {
  if (!publicId || !isCloudinaryConfigured()) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  await cloudinary.uploader.destroy(publicId).catch(() => {});
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function getCloudinarySignature(folder = 'portfolio-cms') {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary is not configured in environment variables.');
  }
  configureCloudinary();
  const timestamp = Math.round(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUDINARY_API_SECRET!
  );
  return {
    signature,
    timestamp,
    folder,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
  };
}

export interface CloudinaryRemoteResource {
  public_id: string;
  secure_url: string;
  format: string;
  resource_type: string;
  width?: number;
  height?: number;
  bytes?: number;
  created_at?: string;
}

export async function listCloudinaryResources(
  maxResults = 60
): Promise<CloudinaryRemoteResource[]> {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary is not configured.');
  }
  configureCloudinary();
  const res = await cloudinary.api.resources({
    type: 'upload',
    max_results: maxResults,
  });
  return Array.isArray(res.resources) ? res.resources : [];
}

export async function uploadLocalFileToCloudinary(
  absoluteFilePath: string,
  folder = 'portfolio-cms',
  publicIdOverride?: string
) {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary is not configured.');
  }
  configureCloudinary();
  const baseName = path
    .basename(absoluteFilePath, path.extname(absoluteFilePath))
    .replace(/[^a-zA-Z0-9-_]/g, '-');
  const result = await cloudinary.uploader.upload(absoluteFilePath, {
    folder,
    public_id: publicIdOverride || baseName,
    overwrite: true,
    resource_type: 'auto',
  });
  return {
    url: result.secure_url,
    publicId: result.public_id,
    provider: 'cloudinary' as const,
    filename: path.basename(absoluteFilePath),
    mimeType: `image/${result.format || 'jpeg'}`,
    format: result.format,
    resourceType: result.resource_type,
    accessMode: 'public' as const,
    width: result.width || 0,
    height: result.height || 0,
    sizeBytes: result.bytes || 0,
  };
}
