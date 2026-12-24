import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';
import { isLocalPreview } from '@/lib/publication';

export default function robots(): MetadataRoute.Robots {
  if (isLocalPreview) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/preview/', '/admin/', '/local-preview/'] }, sitemap: `${siteUrl}/sitemap.xml` };
}
