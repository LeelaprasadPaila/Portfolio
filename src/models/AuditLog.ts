import { Schema, model, models } from 'mongoose';

const AuditLogSchema = new Schema(
  {
    actorEmail: { type: String, required: true },
    action: { type: String, required: true },
    resource: { type: String, required: true },
    resourceId: { type: String, default: '' },
    details: { type: String, default: '' },
    ipAddress: { type: String, default: '' },
    severity: { type: String, enum: ['info', 'warning', 'critical'], default: 'info' },
  },
  { timestamps: true }
);

AuditLogSchema.index({ createdAt: -1 });
AuditLogSchema.index({ resource: 1, action: 1 });

export const AuditLog = models.AuditLog || model('AuditLog', AuditLogSchema);
