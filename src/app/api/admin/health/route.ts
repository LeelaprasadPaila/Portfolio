import mongoose from 'mongoose';
import { NextResponse } from 'next/server';
import { connectDB, isMongoConfigured } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/auth';
import { isCloudinaryConfigured } from '@/lib/media';
import { isGoogleDriveConfigured } from '@/lib/backup';
import { BackupHistory } from '@/models/BackupHistory';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  if (!isMongoConfigured()) {
    return NextResponse.json({
      database: { status: 'disconnected', latencyMs: null },
      cloudinary: { configured: isCloudinaryConfigured() },
      googleDrive: { configured: isGoogleDriveConfigured() },
      lastBackup: null,
    });
  }

  const start = Date.now();
  try {
    await connectDB();
    const state = mongoose.connection.readyState;
    const statusMap: Record<number, string> = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnected',
    };

    if (state === 1 && mongoose.connection.db) {
      await mongoose.connection.db.admin().ping();
    }

    const lastBackup = await BackupHistory.findOne()
      .sort({ createdAt: -1 })
      .select('provider status triggerType recordsCount createdAt')
      .lean();

    return NextResponse.json({
      database: {
        status: statusMap[state] || 'error',
        latencyMs: Date.now() - start,
      },
      cloudinary: { configured: isCloudinaryConfigured() },
      googleDrive: { configured: isGoogleDriveConfigured() },
      lastBackup,
    });
  } catch {
    return NextResponse.json({
      database: { status: 'error', latencyMs: Date.now() - start },
      cloudinary: { configured: isCloudinaryConfigured() },
      googleDrive: { configured: isGoogleDriveConfigured() },
      lastBackup: null,
    });
  }
}
