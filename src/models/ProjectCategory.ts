import { Schema, model, models } from 'mongoose';

const ProjectCategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: '' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const ProjectCategory =
  models.ProjectCategory || model('ProjectCategory', ProjectCategorySchema);
