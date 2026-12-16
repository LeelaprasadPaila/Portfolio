import { Schema, model, models } from 'mongoose';

const NavigationItemSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
    isExternal: { type: Boolean, default: false },
    experiences: {
      type: [String],
      default: ['personal', 'professional', 'business', 'travel'],
    },
  },
  { timestamps: true }
);

NavigationItemSchema.index({ order: 1 });

export const NavigationItem = models.NavigationItem || model('NavigationItem', NavigationItemSchema);
