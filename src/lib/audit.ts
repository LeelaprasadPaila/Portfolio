import { connectDB, isMongoConfigured } from './mongodb';
import { AuditLog } from '@/models/AuditLog';

export async function recordAuditLog(entry: {
  actorEmail: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: string;
  ipAddress?: string;
  severity?: 'info' | 'warning' | 'critical';
}): Promise<void> {
  if (!isMongoConfigured()) return;
  try {
    await connectDB();
    await AuditLog.create(entry);
  } catch {
    // Audit logging must never crash primary request handling
  }
}
