import Link from 'next/link';
import { getArticles } from '@/lib/cms';
import ArticleList from '@/components/blog/ArticleList';

export default async function LatestArticles({ category }: { category?: string }) {
  const articles = (await getArticles()).filter(a => !category || a.category.includes(category)).slice(0, 3);
  if (!articles.length) return null;
  return <section className="deferred-section mx-auto max-w-6xl px-4 py-14"><h2 className="mb-8 text-3xl font-bold text-[#5F8A32]">{category ? '関連する英語学習コラム' : '最新の英語学習コラム'}</h2><ArticleList articles={articles} /><p className="mt-6"><Link href="/blog" className="underline underline-offset-4">コラム一覧を見る</Link></p></section>;
}
