import 'server-only';
import { cache } from 'react';
import { z } from 'zod';
import { slugPattern } from './content';

const imageSchema = z.object({ url: z.string(), width: z.number().optional(), height: z.number().optional() });
const date = z.string().refine(value => Number.isFinite(Date.parse(value)));
export const articleSchema = z.object({
  id: z.string(), title: z.string().min(1), slug: z.string().max(120).regex(slugPattern),
  category: z.array(z.string()).default([]), excerpt: z.string().default(''),
  eyecatch: imageSchema.optional(), imageAlt: z.string().default(''), body: z.string().default(''),
  youtubeUrl: z.string().optional(), author: z.string().optional(), publishedAt: date.optional(),
  updatedAt: date.optional(), revisedAt: date.optional(), seoTitle: z.string().optional(), seoDescription: z.string().optional(),
  relatedPrograms: z.array(z.string()).default([]),
});
export type Article = z.infer<typeof articleSchema>;
const summaryFields = 'id,title,slug,category,excerpt,eyecatch,imageAlt,author,publishedAt,updatedAt,revisedAt,seoTitle,seoDescription,relatedPrograms';

async function requestCms(path: string, params: URLSearchParams, fresh = false): Promise<unknown | null> {
  const domain = process.env.MICROCMS_SERVICE_DOMAIN;
  const key = process.env.MICROCMS_API_KEY;
  if (!domain || !key || !/^[a-z0-9][a-z0-9-]*$/.test(domain)) return null;
  try {
    const response = await fetch(`https://${domain}.microcms.io/api/v1/articles${path}?${params}`, {
      headers: { 'X-MICROCMS-API-KEY': key }, signal: AbortSignal.timeout(5000),
      ...(fresh ? { cache: 'no-store' as const } : { next: { revalidate: 60, tags: ['articles'] } }),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch { return null; } // 秘密やAPI本文をログに出さず、主要ページを保護する。
}

export const getArticles = cache(async (): Promise<Article[]> => {
  const articles: Article[] = [];
  for (let offset = 0; offset < 10000; offset += 100) {
    const data = await requestCms('', new URLSearchParams({ limit: '100', offset: String(offset), orders: '-publishedAt', fields: summaryFields }));
    const parsed = z.object({ contents: z.array(z.unknown()), totalCount: z.number() }).safeParse(data);
    if (!parsed.success) return [];
    for (const raw of parsed.data.contents) {
      const article = articleSchema.safeParse(raw);
      if (article.success && article.data.publishedAt && Date.parse(article.data.publishedAt) <= Date.now()) articles.push(article.data);
    }
    if (offset + 100 >= parsed.data.totalCount) break;
  }
  // URLの重複は公開しない。microCMSでもスラッグの重複を避ける。
  const counts = new Map<string, number>();
  for (const article of articles) counts.set(article.slug, (counts.get(article.slug) || 0) + 1);
  return articles.filter(a => counts.get(a.slug) === 1);
});

export const getArticle = cache(async (slug: string): Promise<Article | null> => {
  if (!slugPattern.test(slug) || slug.length > 120) return null;
  // 詳細は公開状態を毎回確認し、公開停止済み本文をキャッシュから返さない。
  const data = await requestCms('', new URLSearchParams({ filters: `slug[equals]${slug}`, limit: '2' }), true);
  const parsed = z.object({ contents: z.array(articleSchema), totalCount: z.number() }).safeParse(data);
  if (!parsed.success || parsed.data.totalCount !== 1) return null;
  const article = parsed.data.contents[0];
  return article?.publishedAt && Date.parse(article.publishedAt) <= Date.now() ? article : null;
});

export async function getDraftArticle(id: string, draftKey: string): Promise<Article | null> {
  if (!/^[A-Za-z0-9_-]{1,100}$/.test(id) || !draftKey || draftKey.length > 500) return null;
  const data = await requestCms(`/${encodeURIComponent(id)}`, new URLSearchParams({ draftKey }), true);
  const parsed = articleSchema.safeParse(data);
  return parsed.success ? parsed.data : null;
}
