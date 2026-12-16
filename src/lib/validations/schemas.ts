import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const contactSubmitSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(150),
  inquiryType: z
    .enum(['Collaboration', 'Job Opportunity', 'Freelance', 'General', 'Travel & Media'])
    .default('General'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(4000),
});

export const themeUpdateSchema = z.object({
  activeTheme: z.enum(['dark-futuristic', 'minimal-white', 'dark-gradients', 'parallax-3d']),
  colorMode: z.enum(['light', 'dark']).default('light'),
  accentOverride: z.string().optional().default(''),
  fontPreset: z.enum(['modern', 'editorial', 'geometric']).default('modern'),
  borderRadius: z.enum(['sharp', 'rounded', 'pill']).default('rounded'),
  animationsEnabled: z.boolean().default(true),
  visualEffectsEnabled: z.boolean().default(true),
});

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
