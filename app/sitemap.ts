import { getArticles } from '@/lib/cms';
import { isLocalPreview } from '@/lib/publication';
import { programs, programPagesEnabled } from '@/data/programs';
import type { MetadataRoute } from 'next';
import { courses } from '@/data/courses';
import { siteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isLocalPreview) return [];
  const pages = ['/', '/courses', '/booking', '/contact', '/blog', '/access', ...(process.env.NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED === 'true' ? ['/privacy'] : []), ...(programPagesEnabled ? ['/programs', ...programs.map(p => `/programs/${p.id}`)] : []), ...courses.map(c => `/courses/${c.id}`)].map(path => ({ url: `${siteUrl}${path}` }));
  const articles = await getArticles();
  return [...pages, ...articles.map(a => ({ url: `${siteUrl}/blog/${a.slug}`, ...(a.revisedAt || a.publishedAt ? { lastModified: a.revisedAt || a.publishedAt } : {}) }))];
}
