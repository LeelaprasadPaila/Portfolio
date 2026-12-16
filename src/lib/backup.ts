import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { connectDB } from './mongodb';
import { SiteSettings } from '@/models/SiteSettings';
import { ExperienceSettings } from '@/models/ExperienceSettings';
import { ThemeSettings } from '@/models/ThemeSettings';
import { HomepageSection } from '@/models/HomepageSection';
import { About } from '@/models/About';
import { Project } from '@/models/Project';
import { Certification } from '@/models/Certification';
import { Skill } from '@/models/Skill';
import { Experience } from '@/models/Experience';
import { Education } from '@/models/Education';
import { Achievement } from '@/models/Achievement';
import { TravelDestination } from '@/models/TravelDestination';
import { Adventure } from '@/models/Adventure';
import { GalleryImage } from '@/models/Gallery';
import { BlogPost } from '@/models/Blog';
import { SocialLink } from '@/models/SocialLink';
import { Resume } from '@/models/Resume';
import { Testimonial } from '@/models/Testimonial';
import { MediaAsset } from '@/models/MediaAsset';
import { BackupHistory } from '@/models/BackupHistory';

export function isGoogleDriveConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_DRIVE_CLIENT_ID &&
      process.env.GOOGLE_DRIVE_CLIENT_SECRET &&
      process.env.GOOGLE_DRIVE_REFRESH_TOKEN
  );
}

async function getDriveAccessToken(): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_DRIVE_CLIENT_ID || '',
      client_secret: process.env.GOOGLE_DRIVE_CLIENT_SECRET || '',
      refresh_token: process.env.GOOGLE_DRIVE_REFRESH_TOKEN || '',
      grant_type: 'refresh_token',
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || 'Failed to obtain Google Drive access token');
  }
  return data.access_token;
}

export async function runPlatformBackup(triggerType: 'manual' | 'scheduled' = 'manual') {
  await connectDB();

  const [
    siteSettings,
    experienceSettings,
    themeSettings,
    homepageSections,
    about,
    projects,
    certificates,
    skills,
    experiences,
    education,
    achievements,
    travel,
    adventures,
    gallery,
    blogs,
    socials,
    resume,
    testimonials,
    mediaAssets,
  ] = await Promise.all([
    SiteSettings.find().lean(),
    ExperienceSettings.find().lean(),
    ThemeSettings.find().lean(),
    HomepageSection.find().lean(),
    About.find().lean(),
    Project.find().lean(),
    Certification.find().lean(),
    Skill.find().lean(),
    Experience.find().lean(),
    Education.find().lean(),
    Achievement.find().lean(),
    TravelDestination.find().lean(),
    Adventure.find().lean(),
    GalleryImage.find().lean(),
    BlogPost.find().lean(),
    SocialLink.find().lean(),
    Resume.find().lean(),
    Testimonial.find().lean(),
    MediaAsset.find().lean(),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    collections: {
      siteSettings,
      experienceSettings,
      themeSettings,
      homepageSections,
      about,
      projects,
      certificates,
      skills,
      experiences,
      education,
      achievements,
      travel,
      adventures,
      gallery,
      blogs,
      socials,
      resume,
      testimonials,
      mediaManifest: mediaAssets,
    },
  };

  const jsonString = JSON.stringify(payload, null, 2);
  const sizeBytes = Buffer.byteLength(jsonString, 'utf8');
  const collectionsCount = Object.keys(payload.collections).length;
  const recordsCount = Object.values(payload.collections).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );

  const filename = `portfolio-cms-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;

  if (isGoogleDriveConfigured()) {
    try {
      const token = await getDriveAccessToken();
      const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID || '';
      const metadata = {
        name: filename,
        mimeType: 'application/json',
        ...(folderId ? { parents: [folderId] } : {}),
      };

      const boundary = `----cmsbackup${Date.now()}`;
      const multipartBody =
        `--${boundary}\r\n` +
        `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
        `${JSON.stringify(metadata)}\r\n` +
        `--${boundary}\r\n` +
        `Content-Type: application/json\r\n\r\n` +
        `${jsonString}\r\n` +
        `--${boundary}--`;

      const uploadRes = await fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': `multipart/related; boundary=${boundary}`,
          },
          body: multipartBody,
        }
      );
      const driveFile = await uploadRes.json();
      if (!uploadRes.ok) {
        throw new Error(driveFile.error?.message || 'Google Drive upload failed');
      }

      return BackupHistory.create({
        provider: 'google-drive',
        status: 'completed',
        triggerType,
        folderName: folderId || 'My Drive',
        driveFileId: driveFile.id || '',
        driveWebViewLink: driveFile.webViewLink || '',
        collectionsCount,
        recordsCount,
        mediaManifestCount: mediaAssets.length,
        sizeBytes,
      });
    } catch (err) {
      return BackupHistory.create({
        provider: 'google-drive',
        status: 'failed',
        triggerType,
        collectionsCount,
        recordsCount,
        mediaManifestCount: mediaAssets.length,
        sizeBytes,
        errorMessage: err instanceof Error ? err.message : 'Google Drive backup failed',
      });
    }
  }

  // Local archive fallback when Google Drive OAuth env vars are not yet configured
  const backupDir = path.join(process.cwd(), 'backups');
  await mkdir(backupDir, { recursive: true });
  await writeFile(path.join(backupDir, filename), jsonString, 'utf8');

  return BackupHistory.create({
    provider: 'local-export',
    status: 'completed',
    triggerType,
    folderName: 'backups/',
    collectionsCount,
    recordsCount,
    mediaManifestCount: mediaAssets.length,
    sizeBytes,
  });
}
