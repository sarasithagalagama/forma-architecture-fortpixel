import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';
import { JOURNAL_ARTICLES } from '@/data/journal';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://forma.fortpixel.com';

  const staticRoutes = ['', '/studio', '/projects', '/services', '/journal', '/contact', '/privacy'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((a) => ({
    url: `${baseUrl}/journal/${a.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}
