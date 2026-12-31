import type { MetadataRoute } from 'next';
import { SITE_URL, categories, stories } from '@/lib/stories';
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/stories', '/about', '/privacy', '/contact'].map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'daily' as const, priority: p === '' ? 1 : 0.7 }));
  const cats = categories.map((c) => ({ url: `${SITE_URL}/categories/${c.slug}`, changeFrequency: 'weekly' as const, priority: 0.8 }));
  const posts = stories.map((s) => ({ url: `${SITE_URL}/story/${s.slug}`, lastModified: s.date, changeFrequency: 'monthly' as const, priority: 0.9 }));
  return [...staticPages, ...cats, ...posts];
}
