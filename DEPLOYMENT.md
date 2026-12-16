# Personal Digital Identity Platform — Deployment & Backup Guide

## 1. Environment Variables
Configure the following variables in `.env.local` (local) or your hosting provider's Environment Settings (Vercel / Render):

- `MONGODB_URI`: MongoDB Atlas connection string (least-privilege database user, IP allowlist configured).
- `JWT_SECRET`: 64+ character random secret for signing HTTP-only admin session cookies.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`: Pre-provisioned super-admin account credentials.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: Server-side Cloudinary credentials for signed image/certificate uploads.
- `GOOGLE_DRIVE_CLIENT_ID`, `GOOGLE_DRIVE_CLIENT_SECRET`, `GOOGLE_DRIVE_REFRESH_TOKEN`, `GOOGLE_DRIVE_FOLDER_ID`: Optional server-side OAuth2 credentials for Google Drive backups.
- `NEXT_PUBLIC_SITE_URL`: Canonical production URL (used for `sitemap.xml` and `robots.txt`).

## 2. Database Initialization & Seeding
Run once against a fresh MongoDB Atlas cluster (or let the app auto-seed on first request):
```bash
npm run seed
```

## 3. Production Build & Start
```bash
npm ci
npm run build
npm run start
```
On Vercel, connect the repository root (`D:\Portfolio`), set the Environment Variables above, and deploy. On Render, use the included `render.yaml`.

## 4. Google Drive Backup & Restoration
- **What is backed up**: All MongoDB collections (`SiteSettings`, `ExperienceSettings`, `ThemeSettings`, `HomepageSection`, `About`, `Project`, `Certification`, `Skill`, `Experience`, `Education`, `Achievement`, `TravelDestination`, `Adventure`, `GalleryImage`, `BlogPost`, `SocialLink`, `Resume`, `Testimonial`) plus the `MediaAsset` Cloudinary manifest as a timestamped JSON archive.
- **Note on Cloudinary Assets**: MongoDB backups store Cloudinary `publicId`s and URLs; keep Cloudinary auto-backup or periodic asset sync enabled for binary originals.
- **Restoration**:
  1. Download the latest `portfolio-cms-backup-*.json` from your Google Drive backup folder (or `backups/` directory).
  2. Import each collection array under `collections.*` into MongoDB using `mongoimport` or a Mongoose restore script.
  3. Verify database and Cloudinary status in `/admin/health`.
