import LatestArticles from '@/components/sections/LatestArticles';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { programs, programPagesEnabled } from '@/data/programs';
import { courses } from '@/data/courses';
import { pageMetadata, breadcrumb } from '@/lib/seo';
import JsonLd from '@/components/common/JsonLd';
import TrialCTA from '@/components/common/TrialCTA';

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return programPagesEnabled ? programs.map(p => ({ id: p.id })) : []; }
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const program = programs.find(p => p.id === id);
  return program && programPagesEnabled ? pageMetadata(`/programs/${id}`, program.seoTitle, program.description) : { title: 'ページが見つかりません', robots: { index: false } };
}
export default async function ProgramPage({ params }: Props) {
  const { id } = await params;
  const program = programs.find(p => p.id === id);
  if (!programPagesEnabled || !program) notFound();
  return <article className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
    <JsonLd data={breadcrumb([{ name: 'ホーム', path: '/' }, { name: '指導内容', path: '/programs' }, { name: program.title, path: `/programs/${id}` }])} />
    <nav aria-label="パンくず" className="mb-8 flex flex-wrap gap-3 text-sm"><Link href="/">ホーム</Link><span>/</span><Link href="/programs">指導内容</Link><span>/</span><span aria-current="page">{program.title}</span></nav>
    <h1 className="text-3xl font-bold leading-snug text-[#5F8A32] sm:text-4xl">{program.title}</h1>
    <p className="mt-6 text-lg leading-9">{program.description}</p>
    <section className="mt-10 rounded-3xl bg-white p-6 sm:p-8"><h2 className="text-2xl font-bold">このような方へ</h2><p className="mt-4 leading-8">{program.audience}</p><p className="mt-3 leading-8">{program.concern}</p></section>
    <section className="mt-10"><h2 className="text-2xl font-bold">学習内容・ご相談内容</h2><ul className="mt-5 list-disc space-y-3 pl-6 leading-8">{program.topics.map(t => <li key={t}>{t}</li>)}</ul></section>
    <section className="my-10"><h2 className="text-2xl font-bold">関連コース</h2><p className="mt-3 leading-8">コースの概要・対象については、各コースをご覧ください。</p><ul className="mt-5 space-y-4">{courses.filter(c => program.courseIds.includes(c.id)).map(c => <li key={c.id}><Link className="text-[#5F8A32] underline underline-offset-4" href={`/courses/${c.id}`}>{c.title}</Link></li>)}</ul></section>
    <LatestArticles category={program.category} />
    <TrialCTA location={`program-${id}`} />
  </article>;
}
