import { Schema, model, models } from 'mongoose';

const AdminSessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'AdminUser', required: true, index: true },
    tokenId: { type: String, required: true, unique: true, index: true },
    ipAddress: { type: String, default: '' },
    userAgent: { type: String, default: '' },
    expiresAt: { type: Date, required: true, index: true },
    revoked: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const AdminSession = models.AdminSession || model('AdminSession', AdminSessionSchema);
