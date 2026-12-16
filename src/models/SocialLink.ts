import { Schema, model, models } from 'mongoose';

const SocialLinkSchema = new Schema(
  {
    platform: { type: String, required: true, trim: true },
    username: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    followers: { type: String, default: '' },
    bio: { type: String, default: '' },
    iconName: { type: String, default: 'Globe' },
    featured: { type: Boolean, default: true },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

SocialLinkSchema.index({ status: 1, sortOrder: 1 });

export const SocialLink = models.SocialLink || model('SocialLink', SocialLinkSchema);
