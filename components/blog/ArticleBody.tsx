import Image from 'next/image';
import type { Article } from '@/lib/cms';
import { cmsImageUrl, safeArticleHtml, youtubeId } from '@/lib/content';
import YouTube from './YouTube';
import FullFontStyles from '@/components/common/FullFontStyles';

export default function ArticleBody({ article }: { article: Article }) {
  const image = cmsImageUrl(article.eyecatch?.url);
  const video = youtubeId(article.youtubeUrl);
  return <article>
    <FullFontStyles />
    <p className="mb-4 text-[#5F8A32]">{article.category.join(' / ')}</p>
    <h1 className="break-words text-3xl font-bold leading-snug text-[#5F8A32] sm:text-4xl">{article.title}</h1>
    <div className="mt-5 flex flex-wrap gap-4 text-sm text-stone-600">
      {article.publishedAt && <p>公開日：<time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo' })}</time></p>}
      {article.revisedAt && article.revisedAt !== article.publishedAt && <p>更新日：<time dateTime={article.revisedAt}>{new Date(article.revisedAt).toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo' })}</time></p>}
      {article.author && <p>著者：{article.author}</p>}
    </div>
    {image && <Image src={image} alt={article.imageAlt} width={article.eyecatch?.width || 1200} height={article.eyecatch?.height || 800} loading="eager" fetchPriority="high" sizes="(min-width: 896px) 864px, 100vw" className="my-8 h-auto w-full rounded-2xl" />}
    {article.excerpt && <p className="my-6 text-lg leading-9">{article.excerpt}</p>}
    <div className="article-body" dangerouslySetInnerHTML={{ __html: safeArticleHtml(article.body) }} />
    {video && <YouTube id={video} />}
  </article>;
}
