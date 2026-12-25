import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/lib/cms';
import { cmsImageUrl } from '@/lib/content';
import FullFontStyles from '@/components/common/FullFontStyles';

export default function ArticleList({ articles }: { articles: Article[] }) {
  return <><FullFontStyles /><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{articles.map(a => {
    const image = cmsImageUrl(a.eyecatch?.url);
    return <Link key={a.id} href={`/blog/${a.slug}`} className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm hover:border-[#5F8A32]">
      {image && <Image src={image} alt={a.imageAlt} width={600} height={400} sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw" className="aspect-[3/2] h-auto w-full object-cover" />}
      <div className="p-6"><p className="text-sm text-[#5F8A32]">{a.category.join(' / ')}</p><h3 className="mt-3 break-words text-xl font-bold leading-8">{a.title}</h3><p className="mt-3 line-clamp-3 leading-7 text-stone-600">{a.excerpt}</p>{a.publishedAt && <time className="mt-4 block text-sm text-stone-500" dateTime={a.publishedAt}>{new Date(a.publishedAt).toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo' })}</time>}</div>
    </Link>;
  })}</div></>;
}
