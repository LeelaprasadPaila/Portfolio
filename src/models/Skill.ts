import { Schema, model, models } from 'mongoose';

const SkillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Languages', 'AI & ML', 'Frameworks', 'Cloud & DevOps', 'Databases', 'Tools'],
      default: 'AI & ML',
    },
    proficiency: { type: Number, min: 1, max: 100, default: 85 },
    icon: { type: String, default: '' },
    featured: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

SkillSchema.index({ category: 1, sortOrder: 1 });

export const Skill = models.Skill || model('Skill', SkillSchema);
