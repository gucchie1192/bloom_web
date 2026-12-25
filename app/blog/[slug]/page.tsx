import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle, getArticles } from '@/lib/cms';
import { cmsImageUrl } from '@/lib/content';
import { programs, programPagesEnabled } from '@/data/programs';
import { breadcrumb, pageMetadata, siteUrl } from '@/lib/seo';
import ArticleBody from '@/components/blog/ArticleBody';
import ArticleList from '@/components/blog/ArticleList';
import JsonLd from '@/components/common/JsonLd';
import TrialCTA from '@/components/common/TrialCTA';

type Props = { params: Promise<{ slug: string }> };
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) return { title: '記事が見つかりません', robots: { index: false } };
  const meta = pageMetadata(`/blog/${slug}`, a.seoTitle || `${a.title}｜Bloom English`, a.seoDescription || a.excerpt, cmsImageUrl(a.eyecatch?.url));
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article' as const, publishedTime: a.publishedAt, modifiedTime: a.revisedAt } };
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params; const a = await getArticle(slug);
  if (!a) notFound();
  const related = (await getArticles()).filter(b => b.slug !== slug && b.category.some(c => a.category.includes(c))).slice(0, 3);
  return <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
    <nav aria-label="パンくず" className="mb-8 flex flex-wrap gap-3 text-sm"><Link href="/">ホーム</Link><span>/</span><Link href="/blog">英語学習コラム</Link><span>/</span><span aria-current="page">{a.title}</span></nav>
    <JsonLd data={breadcrumb([{ name: 'ホーム', path: '/' }, { name: '英語学習コラム', path: '/blog' }, { name: a.title, path: `/blog/${slug}` }])} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.excerpt, image: cmsImageUrl(a.eyecatch?.url), datePublished: a.publishedAt, dateModified: a.revisedAt, ...(a.author ? { author: { '@type': 'Person', name: a.author } } : {}), publisher: { '@id': `${siteUrl}/#organization` }, mainEntityOfPage: `${siteUrl}/blog/${slug}`, inLanguage: 'ja' }} />
    <ArticleBody article={a} />
    {programPagesEnabled && a.relatedPrograms.length > 0 && <section className="my-10"><h2 className="text-2xl font-bold">関連する指導内容</h2><ul className="mt-4 space-y-4">{programs.filter(p => a.relatedPrograms.includes(p.id)).map(p => <li key={p.id}><Link href={`/programs/${p.id}`} className="underline text-[#5F8A32]">{p.title}</Link></li>)}</ul></section>}
    {related.length > 0 && <section className="my-12"><h2 className="mb-6 text-2xl font-bold">関連コラム</h2><ArticleList articles={related} /></section>}
    <div className="mt-12"><TrialCTA location="article-bottom" /></div>
  </div>;
}
