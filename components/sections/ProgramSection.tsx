import Link from 'next/link';
import { programs, programPagesEnabled } from '@/data/programs';

export default function ProgramSection() {
  if (!programPagesEnabled) return null;
  return <section className="deferred-section mx-auto max-w-6xl px-4 py-14" aria-labelledby="program-heading">
    <h2 id="program-heading" className="text-3xl font-bold text-[#5F8A32]">目的から探す指導内容</h2>
    <p className="mt-4 leading-8">品川区大井町で、目標に合わせた英語学習を。コースの選び方や学習内容をご案内します。</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{programs.map(p => <Link key={p.id} href={`/programs/${p.id}`} data-program-id={p.id} className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm transition hover:border-[#5F8A32]">
      <h3 className="text-xl font-bold text-[#5F8A32]">{p.title}</h3><p className="mt-3 leading-7 text-stone-600">{p.summary}</p>
    </Link>)}</div>
  </section>;
}
