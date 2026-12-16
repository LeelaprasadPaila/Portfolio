import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/auth';
import { BackupHistory } from '@/models/BackupHistory';
import { isGoogleDriveConfigured, runPlatformBackup } from '@/lib/backup';
import { recordAuditLog } from '@/lib/audit';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const items = await BackupHistory.find().sort({ createdAt: -1 }).limit(30).lean();
    return NextResponse.json({
      items,
      googleDriveConfigured: isGoogleDriveConfigured(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load backup history' },
      { status: 500 }
    );
  }
}

export async function POST() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    const record = await runPlatformBackup('manual');
    await recordAuditLog({
      actorEmail: auth.session.email,
      action: 'backup_run',
      resource: 'backup',
      resourceId: String(record._id),
      details: `${record.provider} (${record.status})`,
      severity: record.status === 'failed' ? 'warning' : 'info',
    });
    return NextResponse.json({ item: record }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Backup failed' },
      { status: 500 }
    );
  }
}
