import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* ロゴ・説明 */}
          <div>
            <Image
              src="/images/bloomenglish-logo.png"
              alt="BloomEnglish ロゴ"
              width={160}
              height={54}
              className="h-auto w-[130px] object-contain mb-2"
            />
            <p className="text-gray-400 text-sm">
              英語を、世界とつながる力へ。Bloom Englishは、4技能をバランスよく育てます。
            </p>
          </div>

          {/* リンク */}
          <div>
            <h4 className="font-semibold mb-4">メニュー</h4>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block text-gray-400 hover:text-white transition">ホーム</Link>
              <Link href="/courses" className="block text-gray-400 hover:text-white transition">コース</Link>
              <Link href="/instructors" className="block text-gray-400 hover:text-white transition">講師</Link>
              
              <Link href="/results" className="block text-gray-400 hover:text-white transition">実績</Link>
              <a href="https://www.instagram.com/bloomenglish2026?igsh=MWZheG1hN2owY2o1Yw==" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition">Instagram</a>
            </nav>
          </div>

          {/* 問い合わせ */}
          <div>
            <h4 className="font-semibold mb-4">お問い合わせ</h4>
            
            <p className="text-gray-400 text-sm mb-4">
              <strong>メール:</strong> info@english-academy.jp
            </p>
            <Link href="/contact" className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm">
              お問い合わせ
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 Bloom English. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            <a href="https://www.instagram.com/bloomenglish2026?igsh=MWZheG1hN2owY2o1Yw==" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
          </p>
        </div>
      </div>
    </footer>
  );
}