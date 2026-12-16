import { Schema, model, models } from 'mongoose';

const SiteSettingsSchema = new Schema(
  {
    siteName: { type: String, required: true, default: 'LeelaPrasad. Paila' },
    logoText: { type: String, default: 'LeelaPrasad' },
    tagline: { type: String, default: 'Explore · Build · Inspire' },
    seoTitle: { type: String, default: 'Leela Prasad Paila | AI Engineer, Traveler & Creator' },
    seoDescription: {
      type: String,
      default:
        'Personal portfolio, AI/ML engineering projects, travel journals, outdoor adventures, photography, and blog by Leela Prasad Paila.',
    },
    seoKeywords: { type: [String], default: ['AI Engineer', 'Full-Stack', 'Travel', 'Portfolio'] },
    ogImageUrl: { type: String, default: '/images/profile.png' },
    footerText: { type: String, default: 'CODE · TRAVEL · EXPLORE · INSPIRE' },
    contactEmail: { type: String, default: 'pailaleelaprasad@gmail.com' },
    analyticsId: { type: String, default: '' },
  },
  { timestamps: true }
);

export const SiteSettings = models.SiteSettings || model('SiteSettings', SiteSettingsSchema);
