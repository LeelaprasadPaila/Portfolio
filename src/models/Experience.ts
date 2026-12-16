import { Schema, model, models } from 'mongoose';

const ExperienceSchema = new Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, default: '' },
    period: { type: String, required: true },
    type: {
      type: String,
      enum: ['Full-time', 'Internship', 'Freelance', 'Research', 'Leadership'],
      default: 'Full-time',
    },
    description: { type: String, required: true },
    highlights: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    current: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ExperienceSchema.index({ status: 1, sortOrder: 1 });

export const Experience = models.Experience || model('Experience', ExperienceSchema);
