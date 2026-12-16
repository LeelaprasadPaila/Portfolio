import { Schema, model, models } from 'mongoose';

const HomepageSectionSchema = new Schema(
  {
    experienceId: {
      type: String,
      enum: ['central', 'personal', 'professional', 'business', 'travel'],
      required: true,
      index: true,
    },
    sectionKey: { type: String, required: true },
    heading: { type: String, required: true },
    subheading: { type: String, default: '' },
    ctaLabel: { type: String, default: '' },
    ctaHref: { type: String, default: '' },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    featuredIds: { type: [String], default: [] },
  },
  { timestamps: true }
);

HomepageSectionSchema.index({ experienceId: 1, order: 1 });

export const HomepageSection =
  models.HomepageSection || model('HomepageSection', HomepageSectionSchema);
