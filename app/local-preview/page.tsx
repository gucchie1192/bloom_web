import Link from 'next/link';
import { requireLocalPreview } from '@/lib/local-preview';
import { programs } from '@/data/programs';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'ローカル専用プレビュー｜Bloom English', robots: { index: false, follow: false } };
export default async function LocalPreview() {
  await requireLocalPreview();
  return <div className="mx-auto max-w-4xl px-4 py-12"><h1 className="text-3xl font-bold text-[#5F8A32]">ローカル専用プレビュー</h1><p className="my-6 leading-8">この画面は手元の確認専用です。本番の公開承認状態は変更しません。アクセス解析は無効です。</p><h2 className="text-2xl font-bold">指導内容の掲載案</h2><ul className="my-6 space-y-4">{programs.map(p => <li key={p.id}><Link className="underline" href={`/programs/${p.id}`}>{p.title}</Link></li>)}</ul><h2 className="text-2xl font-bold">記事のデザイン</h2><p className="my-6"><Link className="underline" href="/local-preview/article">確認専用の記事レイアウトを見る</Link></p><p><Link className="underline" href="/privacy">個人情報とアクセス解析の掲載案を見る</Link></p></div>;
}
