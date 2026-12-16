import { Schema, model, models } from 'mongoose';

const HighlightSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
    icon: { type: String, default: 'Sparkles' },
  },
  { _id: false }
);

const SectionConfigSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const HomeContentSchema = new Schema(
  {
    greeting: { type: String, default: "HELLO, I'M" },
    fullName: { type: String, required: true, default: 'LeelaPrasad. Paila' },
    profileImageUrl: { type: String, default: '/images/profile.png' },
    tagline: { type: String, default: 'Building Ideas. Exploring Worlds. Creating Experiences.' },
    shortIntro: {
      type: String,
      default:
        'A Technical Analyst, AI Engineer, Traveler, and Adventure Enthusiast passionate about technology, nature, and life.',
    },
    currentRole: { type: String, default: 'Technical Analyst & AI Engineer' },
    location: { type: String, default: 'Hyderabad, India' },
    statusBadge: { type: String, default: 'Live Life Beyond Limits' },
    highlights: { type: [HighlightSchema], default: [] },
    sectionsConfig: { type: [SectionConfigSchema], default: [] },
    ctaTitle: { type: String, default: "Let's Build & Explore Together" },
    ctaSubtitle: {
      type: String,
      default: 'Open to AI engineering collaborations, product builds, and adventure stories.',
    },
  },
  { timestamps: true }
);

export const HomeContent = models.HomeContent || model('HomeContent', HomeContentSchema);
