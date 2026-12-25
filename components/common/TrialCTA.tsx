import Link from 'next/link';

export default function TrialCTA({ location = 'page' }: { location?: string }) {
  return <section className="rounded-3xl bg-[#FFF1E5] px-5 py-10 text-center sm:px-8" aria-label="無料体験レッスンのご案内">
    <h2 className="text-2xl font-bold text-[#5F8A32]">まずは無料体験でご相談ください</h2>
    <p className="mx-auto mt-4 max-w-2xl leading-8">現在の学習状況や目標をお聞かせください。</p>
    <Link href="/booking" data-cta-location={location} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#F26A1B] px-6 py-4 font-bold text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-4">無料体験レッスンを申し込む</Link>
    <p className="mt-5"><Link href="/contact" className="underline underline-offset-4">指導内容について問い合わせる</Link></p>
  </section>;
}
