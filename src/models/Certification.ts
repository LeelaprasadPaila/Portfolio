import { Schema, model, models } from 'mongoose';

const CertificationSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    issueDate: { type: String, default: '' },
    expirationDate: { type: String, default: '' },
    credentialId: { type: String, default: '' },
    credentialUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    mediaPublicId: { type: String, default: '' },
    isPrivate: { type: Boolean, default: false },
    description: { type: String, default: '' },
    category: { type: String, default: 'AI & Cloud' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

CertificationSchema.index({ status: 1, sortOrder: 1 });

export const Certification = models.Certification || model('Certification', CertificationSchema);
