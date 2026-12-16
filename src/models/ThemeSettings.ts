import { Schema, model, models } from 'mongoose';

const ThemeSettingsSchema = new Schema(
  {
    activeTheme: {
      type: String,
      enum: ['dark-futuristic', 'minimal-white', 'dark-gradients', 'parallax-3d'],
      default: 'minimal-white',
      required: true,
    },
    colorMode: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light',
    },
    accentOverride: { type: String, default: '' },
    fontPreset: {
      type: String,
      enum: ['modern', 'editorial', 'geometric'],
      default: 'modern',
    },
    borderRadius: {
      type: String,
      enum: ['sharp', 'rounded', 'pill'],
      default: 'rounded',
    },
    animationsEnabled: { type: Boolean, default: true },
    visualEffectsEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const ThemeSettings = models.ThemeSettings || model('ThemeSettings', ThemeSettingsSchema);
