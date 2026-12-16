import { Schema, model, models } from 'mongoose';

const AdventureSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    activityType: {
      type: String,
      enum: ['Trekking', 'Hiking', 'Road Trip', 'Bike Ride', 'Camping', 'Outdoor', 'Other'],
      default: 'Trekking',
    },
    location: { type: String, required: true },
    date: { type: String, default: '' },
    difficulty: { type: String, enum: ['Easy', 'Moderate', 'Challenging', 'Extreme'], default: 'Moderate' },
    duration: { type: String, default: '' },
    summary: { type: String, required: true },
    story: { type: String, default: '' },
    coverImageUrl: { type: String, default: '' },
    galleryImages: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

AdventureSchema.index({ status: 1, featured: -1, sortOrder: 1 });

export const Adventure = models.Adventure || model('Adventure', AdventureSchema);
