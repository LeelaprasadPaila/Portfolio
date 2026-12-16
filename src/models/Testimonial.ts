import { Schema, model, models } from 'mongoose';

const TestimonialSchema = new Schema(
  {
    authorName: { type: String, required: true, trim: true },
    authorRole: { type: String, required: true, trim: true },
    company: { type: String, default: '' },
    quote: { type: String, required: true },
    avatarUrl: { type: String, default: '' },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    featured: { type: Boolean, default: true },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Testimonial = models.Testimonial || model('Testimonial', TestimonialSchema);
