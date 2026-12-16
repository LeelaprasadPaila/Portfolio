import { Schema, model, models } from 'mongoose';

const AdminUserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['superadmin', 'editor'], default: 'superadmin' },
    avatarUrl: { type: String, default: '' },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

export const AdminUser = models.AdminUser || model('AdminUser', AdminUserSchema);
