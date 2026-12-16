import type { MetadataRoute } from 'next';
import {
  getPublishedAdventures,
  getPublishedBlogs,
  getPublishedProjects,
  getPublishedTravel,
} from '@/services/cmsData';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://leelaprasad.dev';
  const staticRoutes = [
    '',
    '/personal',
    '/professional',
    '/business',
    '/travel',
    '/portfolio',
    '/about',
    '/certifications',
    '/skills-experience',
    '/adventures',
    '/gallery',
    '/blog',
    '/social',
    '/achievements',
    '/resume',
    '/contact',
  ];

  const [projects, travel, adventures, blogs] = await Promise.all([
    getPublishedProjects(),
    getPublishedTravel(),
    getPublishedAdventures(),
    getPublishedBlogs(),
  ]);

  const dynamicRoutes = [
    ...projects.map((p: any) => `/portfolio/${p.slug}`),
    ...travel.map((t: any) => `/travel/${t.slug}`),
    ...adventures.map((a: any) => `/adventures/${a.slug}`),
    ...blogs.map((b: any) => `/blog/${b.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
