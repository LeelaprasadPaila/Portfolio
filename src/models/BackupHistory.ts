import { Schema, model, models } from 'mongoose';

const BackupHistorySchema = new Schema(
  {
    provider: { type: String, enum: ['google-drive', 'local-export'], default: 'google-drive' },
    status: { type: String, enum: ['completed', 'failed', 'partial'], default: 'completed' },
    triggerType: { type: String, enum: ['manual', 'scheduled'], default: 'manual' },
    folderName: { type: String, default: 'Portfolio-CMS-Backups' },
    driveFileId: { type: String, default: '' },
    driveWebViewLink: { type: String, default: '' },
    collectionsCount: { type: Number, default: 0 },
    recordsCount: { type: Number, default: 0 },
    mediaManifestCount: { type: Number, default: 0 },
    sizeBytes: { type: Number, default: 0 },
    errorMessage: { type: String, default: '' },
  },
  { timestamps: true }
);

BackupHistorySchema.index({ createdAt: -1 });

export const BackupHistory = models.BackupHistory || model('BackupHistory', BackupHistorySchema);
