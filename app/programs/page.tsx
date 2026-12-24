import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { programPagesEnabled } from '@/data/programs';
import ProgramSection from '@/components/sections/ProgramSection';
import TrialCTA from '@/components/common/TrialCTA';

export const metadata = pageMetadata('/programs', '大井町の英語学習・指導内容｜Bloom English', '英語4技能・学校英語、英検、IELTSなどの指導内容と、目的に合わせた学習相談をご案内します。');
export default function Programs() {
  if (!programPagesEnabled) notFound();
  return <div className="mx-auto max-w-6xl px-4 py-12"><h1 className="text-3xl font-bold text-[#5F8A32]">指導内容・英語学習のご相談</h1><ProgramSection /><TrialCTA location="programs" /></div>;
}
