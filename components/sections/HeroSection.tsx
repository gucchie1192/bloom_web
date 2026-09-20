import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-[#FFFDF8]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(420px,0.65fr)_minmax(320px,0.35fr)] items-start">
          <div className="lg:max-w-xl">
            <span className="inline-flex rounded-full bg-[#FFF1E5] px-4 py-2 text-sm font-semibold tracking-[0.24em] text-[#F26A1B]">
              英語塾 Bloom English
            </span>
            <h1 className="mt-8 text-4xl font-black tracking-tight text-[#222222] sm:text-5xl lg:text-[4.5rem] leading-[0.92]">
              <span className="block text-[#F26A1B]">英語を、</span>
              <span className="block">
                <span className="text-[#5F8A32]">世界</span>とつながる力へ。
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-9 text-[#3B3B3B]">
              Bloom Englishは、読む・書く・聞く・話すの4技能を通して、
              <br className="hidden sm:block" />
              試験の先につながる英語力を育てます。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/booking"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#F26A1B] px-10 py-4 text-base font-semibold text-white shadow-[0_20px_50px_rgba(242,106,27,0.18)] transition hover:bg-orange-600 sm:w-auto"
              >
                無料体験はこちら
                <span className="ml-3 text-xl">→</span>
              </Link>
              <Link
                href="/#courses"
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-[#5F8A32] bg-white px-10 py-4 text-base font-semibold text-[#5F8A32] transition hover:bg-green-50 sm:w-auto"
              >
                コースを見る
                <span className="ml-3 text-xl">→</span>
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#F2E7D8] bg-white p-8 shadow-[0_30px_90px_rgba(0,0,0,0.08)]">
              <div className="absolute -left-10 -top-10 h-24 w-24 rounded-full bg-[#F26A1B]/10 blur-3xl" />
              <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#5F8A32]/10 blur-3xl" />
              <div className="relative h-[350px] rounded-[1.75rem] bg-[#FFF8EC]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
