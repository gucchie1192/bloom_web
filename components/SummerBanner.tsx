import Link from "next/link";

export default function SummerBanner() {
  return (
    <section className="bg-[#F26A1B] text-white"> 
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">夏期講習 受付中</h3>
          <p className="text-sm">短期間で英語力を伸ばす夏の集中講座。無料体験・ご相談受付中。</p>
        </div>
        <div>
          <Link
            href="/booking"
            className="inline-block rounded-full bg-white text-[#F26A1B] px-4 py-2 font-semibold hover:brightness-95"
          >
            夏期講習を予約する
          </Link>
        </div>
      </div>
    </section>
  );
}
