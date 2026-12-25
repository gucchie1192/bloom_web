import HeroImage from '@/components/common/HeroImage';
import Link from "next/link";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className="bg-[#FFFDF8]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className={`${styles.copy} min-w-0`}>
          <span className={`${styles.fadeUp} ${styles.delay1} inline-block max-w-full rounded-full bg-[#FFF1E5] px-4 py-2 text-xs font-semibold leading-6 tracking-[0.08em] text-[#F26A1B] sm:text-sm sm:tracking-[0.16em]`}>
            ブルーム・イングリッシュ｜<wbr />Bloom English
          </span>
          <h1 className={`${styles.heading} ${styles.fadeUp} ${styles.delay2} mt-8 font-black leading-[1.35] tracking-tight text-[#222222]`}>
            <span className="block text-[#F26A1B]">英語を、</span>
            <span className="block whitespace-nowrap">
              <span className="text-[#5F8A32]">世界</span>とつながる力へ。
            </span>
          </h1>
          <p className={`${styles.fadeUp} ${styles.delay3} mt-6 text-base leading-8 text-[#3B3B3B] sm:text-lg sm:leading-9`}>
            Bloom Englishは、読む・書く・聞く・話すの4技能を通して、世界へ視野を広げ、未来につながる英語力を育てます。
          </p>
          <div className={`${styles.fadeUp} ${styles.delay4} mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center`}>
            <Link href="/booking" className="inline-flex w-full items-center justify-center rounded-full bg-[#F26A1B] px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-orange-600 sm:w-auto">
              無料体験レッスンを申し込む

            </Link>
            <Link href="/#courses" className="inline-flex w-full items-center justify-center rounded-full border-2 border-[#5F8A32] bg-white px-6 py-4 text-base font-semibold text-[#5F8A32] transition hover:bg-green-50 sm:w-auto">
              コースを見る

            </Link>
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-[2rem] shadow-sm">
          <HeroImage />
        </div>
      </div>
    </section>
  );
}
