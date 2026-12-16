import { Schema, model, models } from 'mongoose';

const EducationSchema = new Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    fieldOfStudy: { type: String, default: '' },
    period: { type: String, required: true },
    grade: { type: String, default: '' },
    description: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Education = models.Education || model('Education', EducationSchema);
