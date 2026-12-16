import { Schema, model, models } from 'mongoose';

const TravelDestinationSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    country: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    region: { type: String, default: '' },
    coordinates: {
      lat: { type: Number, default: 17.385 },
      lng: { type: Number, default: 78.4867 },
    },
    visitDate: { type: String, default: '' },
    summary: { type: String, required: true },
    journal: { type: String, default: '' },
    coverImageUrl: { type: String, default: '' },
    galleryImages: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

TravelDestinationSchema.index({ status: 1, featured: -1, sortOrder: 1 });

export const TravelDestination =
  models.TravelDestination || model('TravelDestination', TravelDestinationSchema);
