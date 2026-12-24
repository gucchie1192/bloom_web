import Link from 'next/link';
import { getArticles } from '@/lib/cms';
import { categories } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import ArticleList from '@/components/blog/ArticleList';
import TrialCTA from '@/components/common/TrialCTA';

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }) {
  const { category: input, page } = await searchParams;
  const category = categories.includes(input || '') ? input : undefined;
  const count = (await getArticles()).filter(a => !category || a.category.includes(category)).length;
  const current = Math.min(Math.max(1, Math.ceil(count / 12)), Math.max(1, Math.floor(Number(page)) || 1));
  const query = new URLSearchParams({ ...(category ? { category } : {}), ...(current > 1 ? { page: String(current) } : {}) }).toString();
  const title = `${category ? category + 'の' : ''}英語学習コラム${current > 1 ? `（${current}ページ目）` : ''}｜Bloom English`;
  const description = `${category ? category + 'に関する' : ''}英語学習コラム${current > 1 ? `の${current}ページ目` : ''}。日々の学習に役立つBloom Englishの記事をご紹介します。`;
  return { ...pageMetadata(`/blog${query ? '?' + query : ''}`, title, description), ...(category && count === 0 ? { robots: { index: false, follow: true } } : {}) };
}
export default async function Blog({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }) {
  const { category: input, page } = await searchParams;
  const category = categories.includes(input || '') ? input : undefined;
  const articles = (await getArticles()).filter(a => !category || a.category.includes(category));
  const pages = Math.max(1, Math.ceil(articles.length / 12));
  const current = Math.min(pages, Math.max(1, Math.floor(Number(page)) || 1));
  const query = (n: number) => `/blog?${new URLSearchParams({ ...(category ? { category } : {}), page: String(n) })}`;
  return <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16"><h1 className="text-3xl font-bold text-[#5F8A32]">英語学習コラム</h1><p className="mt-4 leading-8">英語を学ぶ毎日に役立つ情報をお届けします。</p>
    <nav aria-label="記事カテゴリー" className="my-8 flex flex-wrap gap-3">{[undefined, ...categories].map(c => <Link key={c || 'all'} href={c ? `/blog?category=${encodeURIComponent(c)}` : '/blog'} aria-current={category === c ? 'page' : undefined} className={`rounded-full border px-4 py-3 text-sm ${category === c ? 'bg-[#5F8A32] text-white' : 'bg-white'}`}>{c || 'すべて'}</Link>)}</nav>
    {articles.length ? <><h2 className="sr-only">記事一覧</h2><ArticleList articles={articles.slice((current - 1) * 12, current * 12)} />{pages > 1 && <nav aria-label="記事のページ送り" className="my-8 flex items-center justify-center gap-6">{current > 1 && <Link href={query(current - 1)} className="underline">前のページ</Link>}<span>{current} / {pages}</span>{current < pages && <Link href={query(current + 1)} className="underline">次のページ</Link>}</nav>}</> : <p className="my-10 rounded-3xl bg-white p-8 leading-8">{category ? 'このカテゴリーのコラムは現在準備中です。' : 'コラムは現在準備中です。指導内容や無料体験については、お気軽にお問い合わせください。'}</p>}
    <div className="mt-12"><TrialCTA location="blog-list" /></div>
  </div>;
}
