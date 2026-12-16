import { connectDB, isMongoConfigured } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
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
} from '@/lib/seedData';
import type { ThemeConfig } from '@/types/cms';

function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  activeTheme: 'minimal-white',
  colorMode: 'light',
  accentOverride: '',
  fontPreset: 'modern',
  borderRadius: 'rounded',
  animationsEnabled: true,
  visualEffectsEnabled: true,
};

export const DEFAULT_SITE_SETTINGS = {
  siteName: 'LeelaPrasad. Paila',
  logoText: 'LeelaPrasad',
  tagline: 'Explore · Build · Inspire',
  seoTitle: 'Leela Prasad Paila | AI Engineer, Traveler & Creator',
  seoDescription:
    'Personal portfolio, AI/ML engineering projects, travel journals, outdoor adventures, photography, and blog by Leela Prasad Paila.',
  seoKeywords: ['AI Engineer', 'Full-Stack', 'Travel', 'Portfolio'],
  ogImageUrl: '/images/profile.png',
  footerText: 'CODE · TRAVEL · EXPLORE · INSPIRE',
  contactEmail: 'pailaleelaprasad@gmail.com',
};

async function withDb<T>(fn: () => Promise<any>, fallback: any): Promise<T> {
  if (!isMongoConfigured()) {
    return serialize(fallback);
  }
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const res = await fn();
    return serialize(res);
  } catch (err) {
    console.warn('[cmsData] MongoDB unavailable, using seed defaults:', (err as Error).message);
    return serialize(fallback);
  }
}

export async function getThemeConfig(): Promise<ThemeConfig> {
  return withDb(async () => {
    const doc = await ThemeSettings.findOne().sort({ updatedAt: -1 }).lean();
    return (doc as unknown as ThemeConfig) || DEFAULT_THEME_CONFIG;
  }, DEFAULT_THEME_CONFIG);
}

export async function getSiteSettings(): Promise<typeof DEFAULT_SITE_SETTINGS & Record<string, any>> {
  return withDb(async () => {
    const doc = await SiteSettings.findOne().lean();
    return (doc as any) || DEFAULT_SITE_SETTINGS;
  }, DEFAULT_SITE_SETTINGS as any);
}

export async function getNavigationItems() {
  return withDb(async () => {
    const items = await NavigationItem.find({ visible: true }).sort({ order: 1 }).lean();
    return items.length ? items : DEFAULT_NAV_ITEMS;
  }, DEFAULT_NAV_ITEMS);
}

export async function getHomeData(): Promise<any> {
  return withDb(async () => {
    const [
      home,
      projects,
      travel,
      adventures,
      skills,
      experiences,
      gallery,
      blogs,
      achievements,
      socials,
    ] = await Promise.all([
      HomeContent.findOne().lean(),
      Project.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).limit(4).lean(),
      TravelDestination.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).limit(3).lean(),
      Adventure.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).limit(3).lean(),
      Skill.find().sort({ sortOrder: 1 }).limit(8).lean(),
      Experience.find({ status: 'published' }).sort({ sortOrder: 1 }).limit(3).lean(),
      GalleryImage.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).limit(6).lean(),
      BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 }).limit(3).lean(),
      Achievement.find({ status: 'published' }).sort({ sortOrder: 1 }).limit(3).lean(),
      SocialLink.find({ status: 'published' }).sort({ sortOrder: 1 }).lean(),
    ]);

    return {
      home: home || DEFAULT_HOME_CONTENT,
      projects,
      travel,
      adventures,
      skills,
      experiences,
      gallery,
      blogs,
      achievements,
      socials,
    };
  }, {
    home: DEFAULT_HOME_CONTENT,
    projects: DEFAULT_PROJECTS.slice(0, 4),
    travel: DEFAULT_TRAVEL.slice(0, 3),
    adventures: DEFAULT_ADVENTURES.slice(0, 3),
    skills: DEFAULT_SKILLS.slice(0, 8),
    experiences: DEFAULT_EXPERIENCES.slice(0, 3),
    gallery: DEFAULT_GALLERY_IMAGES.slice(0, 6),
    blogs: DEFAULT_BLOG_POSTS.slice(0, 3),
    achievements: DEFAULT_ACHIEVEMENTS.slice(0, 3),
    socials: DEFAULT_SOCIAL_LINKS,
  });
}

export async function getPublishedProjects(
  universe?: 'personal' | 'professional' | 'business' | 'travel'
): Promise<any[]> {
  return withDb(
    () => {
      const query: Record<string, unknown> = { status: 'published' };
      if (universe) {
        query.$or = [
          { visibleIn: universe },
          { visibleIn: { $exists: false } },
          { visibleIn: { $size: 0 } },
        ];
      }
      return Project.find(query).sort({ featured: -1, sortOrder: 1 }).lean();
    },
    DEFAULT_PROJECTS
  );
}

export async function getProjectBySlug(slug: string): Promise<any> {
  return withDb(
    () => Project.findOne({ slug, status: 'published' }).lean(),
    DEFAULT_PROJECTS.find((p) => p.slug === slug) || null
  );
}

export async function getAboutData(): Promise<any> {
  return withDb(async () => (await About.findOne().lean()) || DEFAULT_ABOUT, DEFAULT_ABOUT);
}

export async function getPublishedTravel(): Promise<any[]> {
  return withDb(
    () => TravelDestination.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).lean(),
    DEFAULT_TRAVEL
  );
}

export async function getTravelBySlug(slug: string): Promise<any> {
  return withDb(
    () => TravelDestination.findOne({ slug, status: 'published' }).lean(),
    DEFAULT_TRAVEL.find((t) => t.slug === slug) || null
  );
}

export async function getPublishedAdventures(): Promise<any[]> {
  return withDb(
    () => Adventure.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).lean(),
    DEFAULT_ADVENTURES
  );
}

export async function getAdventureBySlug(slug: string): Promise<any> {
  return withDb(
    () => Adventure.findOne({ slug, status: 'published' }).lean(),
    DEFAULT_ADVENTURES.find((a) => a.slug === slug) || null
  );
}

export async function getSkillsAndExperience(): Promise<{
  skills: any[];
  experiences: any[];
  certifications: any[];
}> {
  return withDb(
    async () => {
      const [skills, experiences, certifications] = await Promise.all([
        Skill.find().sort({ sortOrder: 1 }).lean(),
        Experience.find({ status: 'published' }).sort({ sortOrder: 1 }).lean(),
        Certification.find({ status: 'published' }).sort({ sortOrder: 1 }).lean(),
      ]);
      return { skills, experiences, certifications };
    },
    {
      skills: DEFAULT_SKILLS,
      experiences: DEFAULT_EXPERIENCES,
      certifications: DEFAULT_CERTIFICATIONS,
    }
  );
}

export async function getPublishedGallery(): Promise<any[]> {
  return withDb(
    () => GalleryImage.find({ status: 'published' }).sort({ featured: -1, sortOrder: 1 }).lean(),
    DEFAULT_GALLERY_IMAGES
  );
}

export async function getPublishedBlogs(
  universe?: 'personal' | 'professional' | 'business' | 'travel'
): Promise<any[]> {
  return withDb(
    () => {
      const query: Record<string, unknown> = { status: 'published' };
      if (universe) {
        query.$or = [
          { visibleIn: universe },
          { visibleIn: { $exists: false } },
          { visibleIn: { $size: 0 } },
        ];
      }
      return BlogPost.find(query).sort({ publishedAt: -1 }).lean();
    },
    DEFAULT_BLOG_POSTS
  );
}

export async function getBlogBySlug(slug: string): Promise<any> {
  return withDb(
    () => BlogPost.findOne({ slug, status: 'published' }).lean(),
    DEFAULT_BLOG_POSTS.find((b) => b.slug === slug) || null
  );
}

export async function getPublishedSocials(): Promise<any[]> {
  return withDb(
    () => SocialLink.find({ status: 'published' }).sort({ sortOrder: 1 }).lean(),
    DEFAULT_SOCIAL_LINKS
  );
}

export async function getPublishedAchievements(): Promise<any[]> {
  return withDb(
    () => Achievement.find({ status: 'published' }).sort({ sortOrder: 1 }).lean(),
    DEFAULT_ACHIEVEMENTS
  );
}

export async function getResumeData(): Promise<any> {
  return withDb(async () => (await Resume.findOne().lean()) || DEFAULT_RESUME, DEFAULT_RESUME);
}

export async function getPublishedCertifications(): Promise<any[]> {
  return withDb(
    () => Certification.find({ status: 'published' }).sort({ sortOrder: 1 }).lean(),
    DEFAULT_CERTIFICATIONS
  );
}

export async function getExperienceSettings(): Promise<{
  defaultExperience: 'personal' | 'professional' | 'business' | 'travel';
  availableExperiences: string[];
}> {
  const fallback = {
    defaultExperience: 'personal' as const,
    availableExperiences: ['personal', 'professional', 'business', 'travel'],
  };
  return withDb(async () => {
    const { ExperienceSettings } = await import('@/models/ExperienceSettings');
    const doc = await ExperienceSettings.findOne().lean();
    return (doc as any) || fallback;
  }, fallback);
}

export async function getPublishedTestimonials(): Promise<any[]> {
  return withDb(async () => {
    const { Testimonial } = await import('@/models/Testimonial');
    return Testimonial.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  }, [
    {
      authorName: 'Product Lead',
      authorRole: 'Engineering Partner',
      company: 'A2Z Systems',
      quote:
        'Leela consistently bridges applied AI research with dependable full-stack execution.',
      rating: 5,
    },
  ]);
}
