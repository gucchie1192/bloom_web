import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100/70 via-transparent to-green-100/70" />
      <div className="relative container mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-orange-500 mb-5">
              4 SKILLS × BEYOND EXAMS
            </p>
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight text-gray-900 mb-6">
              <span className="text-orange-500">英語を、</span>
              <span className="text-green-700">世界とつながる力へ。</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Bloom Englishは、読む・書く・聞く・話すの4技能を通して、世界へ視野を広げ、未来につながる英語力を育てます。
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-4 text-white font-semibold shadow-lg shadow-orange-200/50 hover:bg-orange-600 transition"
              >
                無料体験はこちら
                <span className="ml-3 text-xl">→</span>
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center rounded-full border-2 border-green-600 bg-white px-8 py-4 text-green-700 font-semibold hover:bg-green-50 transition"
              >
                コースを見る
                <span className="ml-3 text-xl">→</span>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto max-w-2xl">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_30px_90px_rgba(0,0,0,0.12)] ring-1 ring-black/5 bg-white">
              <Image
                src="/hero-banner.png"
                alt="Bloom English main visual"
                width={900}
                height={650}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
