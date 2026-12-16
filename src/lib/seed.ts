import bcrypt from 'bcryptjs';
import { connectDB, isMongoConfigured } from './mongodb';
import { AdminUser } from '@/models/AdminUser';
import { SiteSettings } from '@/models/SiteSettings';
import { ThemeSettings } from '@/models/ThemeSettings';
import { HomeContent } from '@/models/HomeContent';
import { About } from '@/models/About';
import { NavigationItem } from '@/models/NavigationItem';
import { Project } from '@/models/Project';
import { TravelDestination } from '@/models/TravelDestination';
import { Adventure } from '@/models/Adventure';
import { Skill } from '@/models/Skill';
import { Experience } from '@/models/Experience';
import { Certification } from '@/models/Certification';
import { GalleryImage } from '@/models/Gallery';
import { BlogPost } from '@/models/Blog';
import { SocialLink } from '@/models/SocialLink';
import { Achievement } from '@/models/Achievement';
import { Resume } from '@/models/Resume';
import { ExperienceSettings } from '@/models/ExperienceSettings';
import { Education } from '@/models/Education';
import { Testimonial } from '@/models/Testimonial';
import {
  DEFAULT_ABOUT,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_ADVENTURES,
  DEFAULT_BLOG_POSTS,
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_HOME_CONTENT,
  DEFAULT_NAV_ITEMS,
  DEFAULT_PROJECTS,
  DEFAULT_RESUME,
  DEFAULT_SKILLS,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_TRAVEL,
} from './seedData';

let seededOnce = false;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (!isMongoConfigured() || seededOnce) return;

  await connectDB();

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@leelaprasad.dev').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const adminName = process.env.ADMIN_NAME || 'Leela Prasad Paila';

  const existingAdmin = await AdminUser.findOne({ email: adminEmail }).lean();
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUser.create({
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: 'superadmin',
    });
  }

  if ((await SiteSettings.countDocuments()) === 0) {
    await SiteSettings.create({});
  }
  if ((await ThemeSettings.countDocuments()) === 0) {
    await ThemeSettings.create({ activeTheme: 'minimal-white' });
  }
  if ((await HomeContent.countDocuments()) === 0) {
    await HomeContent.create(DEFAULT_HOME_CONTENT);
  }
  if ((await About.countDocuments()) === 0) {
    await About.create(DEFAULT_ABOUT);
  }
  if ((await NavigationItem.countDocuments()) === 0) {
    await NavigationItem.insertMany(DEFAULT_NAV_ITEMS);
  }
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(DEFAULT_PROJECTS);
  }
  if ((await TravelDestination.countDocuments()) === 0) {
    await TravelDestination.insertMany(DEFAULT_TRAVEL);
  }
  if ((await Adventure.countDocuments()) === 0) {
    await Adventure.insertMany(DEFAULT_ADVENTURES);
  }
  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(DEFAULT_SKILLS);
  }
  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany(DEFAULT_EXPERIENCES);
  }
  if ((await Certification.countDocuments()) === 0) {
    await Certification.insertMany(DEFAULT_CERTIFICATIONS);
  }
  if ((await GalleryImage.countDocuments()) === 0) {
    await GalleryImage.insertMany(DEFAULT_GALLERY_IMAGES);
  }
  if ((await BlogPost.countDocuments()) === 0) {
    await BlogPost.insertMany(DEFAULT_BLOG_POSTS);
  }
  if ((await SocialLink.countDocuments()) === 0) {
    await SocialLink.insertMany(DEFAULT_SOCIAL_LINKS);
  }
  if ((await Achievement.countDocuments()) === 0) {
    await Achievement.insertMany(DEFAULT_ACHIEVEMENTS);
  }
  if ((await Resume.countDocuments()) === 0) {
    await Resume.create(DEFAULT_RESUME);
  }
  if ((await ExperienceSettings.countDocuments()) === 0) {
    await ExperienceSettings.create({
      defaultExperience: 'personal',
      availableExperiences: ['personal', 'professional', 'business', 'travel'],
    });
  }
  if ((await Education.countDocuments()) === 0) {
    await Education.create({
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      institution: 'KL University',
      fieldOfStudy: 'Artificial Intelligence & Machine Learning',
      period: '2021 – 2025',
      description: 'Specialized in Artificial Intelligence, Machine Learning, and Distributed Systems.',
      status: 'published',
      sortOrder: 1,
    });
  }
  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.create({
      authorName: 'Engineering Partner',
      authorRole: 'Product Lead',
      company: 'A2Z Systems',
      quote:
        'Leela consistently bridges applied AI research with dependable full-stack execution.',
      rating: 5,
      featured: true,
      status: 'published',
      sortOrder: 1,
    });
  }

  seededOnce = true;
}

if (typeof require !== 'undefined' && require.main === module) {
  ensureDatabaseSeeded()
    .then(() => {
      console.log('✓ Database seeded successfully.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
