import { Schema, model, models } from 'mongoose';

const ResumeSchema = new Schema(
  {
    fullName: { type: String, required: true, default: 'Leela Prasad Paila' },
    headline: { type: String, default: 'AI / ML Engineer & Technical Analyst' },
    email: { type: String, default: 'pailaleelaprasad@gmail.com' },
    phone: { type: String, default: '+91 9700651322' },
    location: { type: String, default: 'Hyderabad, India' },
    website: { type: String, default: 'https://leelaprasad.dev' },
    summary: { type: String, default: '' },
    pdfUrl: { type: String, default: '' },
    education: {
      type: [
        {
          degree: String,
          institution: String,
          period: String,
          details: String,
        },
      ],
      default: [],
    },
    experience: {
      type: [
        {
          role: String,
          company: String,
          period: String,
          points: [String],
        },
      ],
      default: [],
    },
    skills: {
      type: [
        {
          group: String,
          items: [String],
        },
      ],
      default: [],
    },
    certifications: { type: [String], default: [] },
    projects: {
      type: [
        {
          name: String,
          tech: String,
          summary: String,
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

export const Resume = models.Resume || model('Resume', ResumeSchema);
