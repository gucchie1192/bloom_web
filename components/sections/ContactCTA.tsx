import Link from "next/link";

export default function ContactCTA() {
  return (
    <section id="contact" className="deferred-section py-16 md:py-20 bg-[#FFF8EC]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">さあ、始めましょう</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          無料体験レッスンで、あなたの英語学習をスタートさせてください。<br />
          講師があなたのレベルに合わせてカウンセリングを行います。
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link href="/booking" className="bg-[#F26A1B] text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition inline-block">
            無料体験レッスンを申し込む
          </Link>
          <Link href="/contact" className="bg-white border-2 border-[#5F8A32] text-[#5F8A32] px-8 py-3 rounded-full font-semibold hover:bg-[#EEF5E8] transition inline-block">
            お問い合わせ
          </Link>
        </div>
      </div>
    </section>
  );
}
