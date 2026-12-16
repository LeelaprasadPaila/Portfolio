import { Schema, model, models } from 'mongoose';

const ExperienceConfigItemSchema = new Schema(
  {
    id: {
      type: String,
      enum: ['personal', 'professional', 'business', 'travel'],
      required: true,
    },
    enabled: { type: Boolean, default: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    accentColor: { type: String, default: '' },
    fontPreset: { type: String, enum: ['modern', 'editorial', 'geometric'], default: 'modern' },
    animationIntensity: { type: String, enum: ['none', 'subtle', 'rich'], default: 'rich' },
  },
  { _id: false }
);

const ExperienceSettingsSchema = new Schema(
  {
    defaultExperience: {
      type: String,
      enum: ['personal', 'professional', 'business', 'travel'],
      default: 'personal',
      required: true,
    },
    availableExperiences: {
      type: [String],
      default: ['personal', 'professional', 'business', 'travel'],
    },
    experiences: { type: [ExperienceConfigItemSchema], default: [] },
  },
  { timestamps: true }
);

export const ExperienceSettings =
  models.ExperienceSettings || model('ExperienceSettings', ExperienceSettingsSchema);
