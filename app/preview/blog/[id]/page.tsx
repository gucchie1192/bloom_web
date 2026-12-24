import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { getDraftArticle } from '@/lib/cms';
import { readPreview } from '@/lib/preview';
import ArticleBody from '@/components/blog/ArticleBody';

export const dynamic = 'force-dynamic';
export const metadata = { title: '記事の下書きプレビュー', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = readPreview((await cookies()).get('bloom-preview')?.value);
  if (!session || session.id !== id) notFound();
  const article = await getDraftArticle(id, session.draftKey);
  if (!article) notFound();
  return <div className="mx-auto max-w-4xl px-4 py-12"><p className="mb-8 rounded-2xl bg-orange-100 p-5">下書きプレビューです。一般公開されていません。10分後に閲覧期限が切れます。</p><ArticleBody article={article} /></div>;
}
