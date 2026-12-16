import { Schema, model, models } from 'mongoose';

const AchievementSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Award', 'Certification', 'Milestone', 'Competition', 'Academic', 'Personal'],
      default: 'Award',
    },
    issuer: { type: String, required: true, trim: true },
    date: { type: String, default: '' },
    description: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    documentUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

AchievementSchema.index({ status: 1, sortOrder: 1 });

export const Achievement = models.Achievement || model('Achievement', AchievementSchema);
