import Link from 'next/link';
import Image from 'next/image';
import { requireLocalPreview } from '@/lib/local-preview';
import ArticleBody from '@/components/blog/ArticleBody';
import TrialCTA from '@/components/common/TrialCTA';
import { youtubeId } from '@/lib/content';
import media from '@/data/media.json';
export const dynamic = 'force-dynamic';
export const metadata = { title: '記事レイアウトの確認｜Bloom English', robots: { index: false, follow: false } };
export default async function ArticlePreview({ searchParams }: { searchParams: Promise<{ video?: string }> }) {
  await requireLocalPreview();
  const { video } = await searchParams;
  const safeVideo = youtubeId(video) ? video : undefined;
  return <div className="mx-auto max-w-4xl px-4 py-12"><p className="mb-8 rounded-2xl bg-orange-100 p-5">レイアウト確認用のサンプルです。公開記事・実績ではありません。CMSやサイトマップには登録されません。</p>
    <ArticleBody article={{ id: 'local-only', slug: 'local-only', title: '記事の見出し・画像・動画の表示確認', category: ['英語学習'], excerpt: 'この文章は表示確認用です。実際に投稿する記事では、学習者に伝えたい内容を入力してください。', imageAlt: '', body: '<h2>大きな見出し</h2><p>段落と<strong>太字</strong>、<em>強調</em>、箇条書きの表示を確認できます。</p><h3>小さな見出し</h3><ul><li>最初の項目</li><li>次の項目</li></ul><p><a href="/booking">無料体験のご案内</a></p>', youtubeUrl: safeVideo, relatedPrograms: [] }} />
    <figure className="my-8"><Image src={media.hero.variants.find(v => v.format === 'webp' && v.width === 1080)!.path} alt="既存トップ画像を使った記事画像の表示確認" width={1536} height={1024} loading="eager" unoptimized className="h-auto w-full rounded-2xl" /><figcaption className="mt-3 text-sm">画像は既存のトップ画像です。掲載用の新規写真ではありません。</figcaption></figure>
    <form className="my-8 rounded-2xl border border-orange-200 bg-white p-6" action="/local-preview/article"><label htmlFor="preview-video" className="block font-bold">ご自身のYouTube動画で確認する（任意）</label><input id="preview-video" name="video" type="url" placeholder="https://www.youtube.com/watch?v=…" className="my-4 block w-full min-w-0 rounded border p-3" /><button className="rounded-full bg-[#5F8A32] px-5 py-3 text-white">表示を確認する</button><p className="mt-3 text-sm leading-7">動画の読み込みボタンを押すまでYouTubeには接続しません。</p></form>
    <TrialCTA location="local-preview" /><p className="mt-8"><Link className="underline" href="/local-preview">プレビュー一覧に戻る</Link></p>
  </div>;
}
