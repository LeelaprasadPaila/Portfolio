import { Schema, model, models } from 'mongoose';

const GalleryAlbumSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      enum: ['Personal', 'Travel', 'Adventure', 'Events', 'Other'],
      default: 'Travel',
    },
    description: { type: String, default: '' },
    coverImageUrl: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const GalleryImageSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    caption: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    category: {
      type: String,
      enum: ['Personal', 'Travel', 'Adventure', 'Events', 'Other'],
      default: 'Travel',
    },
    albumId: { type: Schema.Types.ObjectId, ref: 'GalleryAlbum' },
    location: { type: String, default: '' },
    takenAt: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

GalleryImageSchema.index({ status: 1, category: 1, sortOrder: 1 });

export const GalleryAlbum = models.GalleryAlbum || model('GalleryAlbum', GalleryAlbumSchema);
export const GalleryImage = models.GalleryImage || model('GalleryImage', GalleryImageSchema);
