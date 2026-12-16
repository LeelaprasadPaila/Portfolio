import { Schema, model, models } from 'mongoose';

const EducationEntrySchema = new Schema(
  {
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    period: { type: String, required: true },
    description: { type: String, default: '' },
  },
  { _id: false }
);

const AboutSchema = new Schema(
  {
    headline: { type: String, required: true, default: 'A curious mind, always exploring.' },
    intro: { type: String, required: true, default: '' },
    biography: { type: String, default: '' },
    philosophy: { type: String, default: '' },
    interests: { type: [String], default: [] },
    goals: { type: [String], default: [] },
    education: { type: [EducationEntrySchema], default: [] },
    profileImages: { type: [String], default: ['/images/profile.png'] },
  },
  { timestamps: true }
);

export const About = models.About || model('About', AboutSchema);
