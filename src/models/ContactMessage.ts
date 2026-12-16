import { Schema, model, models } from 'mongoose';

const ContactMessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, required: true, trim: true },
    inquiryType: {
      type: String,
      enum: ['Collaboration', 'Job Opportunity', 'Freelance', 'General', 'Travel & Media'],
      default: 'General',
    },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['new', 'read', 'replied', 'archived'],
      default: 'new',
    },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

ContactMessageSchema.index({ status: 1, createdAt: -1 });

export const ContactMessage =
  models.ContactMessage || model('ContactMessage', ContactMessageSchema);
