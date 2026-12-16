import { Schema, model, models } from 'mongoose';

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, required: true, default: 'AI & ML' },
    technologies: { type: [String], default: [] },
    coverImageUrl: { type: String, default: '' },
    galleryImages: { type: [String], default: [] },
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    projectDate: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    visibleIn: {
      type: [String],
      default: ['personal', 'professional', 'business'],
    },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProjectSchema.index({ status: 1, featured: -1, sortOrder: 1 });

export const Project = models.Project || model('Project', ProjectSchema);
