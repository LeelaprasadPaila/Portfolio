import { Schema, model, models } from 'mongoose';

const BlogCategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

const BlogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImageUrl: { type: String, default: '' },
    category: { type: String, default: 'Technology' },
    tags: { type: [String], default: [] },
    readingTimeMinutes: { type: Number, default: 5 },
    featured: { type: Boolean, default: false },
    visibleIn: {
      type: [String],
      default: ['personal', 'professional', 'business', 'travel'],
    },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

BlogPostSchema.index({ status: 1, publishedAt: -1 });
BlogPostSchema.index({ category: 1 });

export const BlogCategory = models.BlogCategory || model('BlogCategory', BlogCategorySchema);
export const BlogPost = models.BlogPost || model('BlogPost', BlogPostSchema);
