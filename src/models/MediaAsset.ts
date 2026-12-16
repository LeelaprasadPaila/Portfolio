import { Schema, model, models } from 'mongoose';

const MediaAssetSchema = new Schema(
  {
    filename: { type: String, required: true },
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    provider: { type: String, enum: ['cloudinary', 'local', 'external'], default: 'local' },
    mimeType: { type: String, default: 'image/jpeg' },
    format: { type: String, default: '' },
    resourceType: { type: String, default: 'image' },
    accessMode: { type: String, enum: ['public', 'authenticated'], default: 'public' },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    sizeBytes: { type: Number, default: 0 },
    folder: { type: String, default: 'portfolio-cms' },
    category: { type: String, default: 'General' },
    tags: { type: [String], default: [] },
    altText: { type: String, default: '' },
  },
  { timestamps: true }
);

MediaAssetSchema.index({ createdAt: -1 });

export const MediaAsset = models.MediaAsset || model('MediaAsset', MediaAssetSchema);
