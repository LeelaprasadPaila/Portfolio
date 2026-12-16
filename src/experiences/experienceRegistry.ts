import type { ThemeId } from '@/types/cms';

export type ExperienceId = 'personal' | 'professional' | 'business' | 'travel';

export interface ExperienceSpec {
  id: ExperienceId;
  title: string;
  subtitle: string;
  description: string;
  route: string;
  themeId: ThemeId;
  defaultColorMode: 'light' | 'dark';
  audience: string;
  cardImage: string;
  accentHex: string;
  navLinks: Array<{ label: string; href: string }>;
}

export const EXPERIENCE_REGISTRY: Record<ExperienceId, ExperienceSpec> = {
  personal: {
    id: 'personal',
    title: 'Personal',
    subtitle: 'Discover My World',
    description: 'Memories, lifestyle, interests and adventures.',
    route: '/personal',
    themeId: 'parallax-3d',
    defaultColorMode: 'dark',
    audience: 'Friends, relatives & personal connections',
    cardImage: '/images/Portfolio_image.png',
    accentHex: '#00F2FF',
    navLinks: [
      { label: 'Hub', href: '/' },
      { label: 'Personal', href: '/personal' },
      { label: 'About Me', href: '/about' },
      { label: 'Travel', href: '/travel' },
      { label: 'Adventures', href: '/adventures' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Blog & Stories', href: '/blog' },
      { label: 'Social', href: '/social' },
      { label: 'Achievements', href: '/achievements' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  professional: {
    id: 'professional',
    title: 'Professional',
    subtitle: 'My Professional Journey',
    description: 'Skills, qualifications, experience and career achievements.',
    route: '/professional',
    themeId: 'minimal-white',
    defaultColorMode: 'light',
    audience: 'Recruiters, hiring managers & interviewers',
    cardImage: '/images/profile.png',
    accentHex: '#2563EB',
    navLinks: [
      { label: 'Hub', href: '/' },
      { label: 'Professional', href: '/professional' },
      { label: 'About Me', href: '/about' },
      { label: 'Skills & Experience', href: '/skills-experience' },
      { label: 'Projects', href: '/portfolio' },
      { label: 'Certifications', href: '/certifications' },
      { label: 'Achievements', href: '/achievements' },
      { label: 'Resume / CV', href: '/resume' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  business: {
    id: 'business',
    title: 'Business',
    subtitle: "Let's Build Something",
    description: 'Projects, services, technology and professional collaborations.',
    route: '/business',
    themeId: 'dark-futuristic',
    defaultColorMode: 'dark',
    audience: 'Clients, startups & technical partners',
    cardImage: '/images/projects/project-1-thumb.png',
    accentHex: '#12E6E8',
    navLinks: [
      { label: 'Hub', href: '/' },
      { label: 'Business', href: '/business' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Skills & Experience', href: '/skills-experience' },
      { label: 'Blog & Stories', href: '/blog' },
      { label: 'Certifications', href: '/certifications' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  travel: {
    id: 'travel',
    title: 'Travel',
    subtitle: 'Explore Beyond Boundaries',
    description: 'Destinations, photography, adventures and travel experiences.',
    route: '/travel',
    themeId: 'dark-gradients',
    defaultColorMode: 'dark',
    audience: 'Travelers, explorers & creative collaborators',
    cardImage: '/images/harihar-fort-1.jpg',
    accentHex: '#A855F7',
    navLinks: [
      { label: 'Hub', href: '/' },
      { label: 'Travel', href: '/travel' },
      { label: 'Adventures', href: '/adventures' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Blog & Stories', href: '/blog' },
      { label: 'Social', href: '/social' },
      { label: 'Contact', href: '/contact' },
    ],
  },
};

export const EXPERIENCE_ORDER: ExperienceId[] = [
  'personal',
  'professional',
  'business',
  'travel',
];
