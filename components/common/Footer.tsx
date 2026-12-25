import media from '@/data/media.json';
import TrialCTA from './TrialCTA';
import Image from "next/image";
import Link from "next/link";
import LocationAddress from "./LocationAddress";

type FooterProps = {
  showPrograms?: boolean;
  showPrivacy?: boolean;
  showBlog?: boolean;
};

export default function Footer({ showPrograms = false, showPrivacy = false, showBlog = false }: FooterProps) {
  return (
    <footer className="deferred-section bg-gray-800 text-white py-12">
      <div className="mx-auto mb-10 max-w-5xl px-4 text-stone-800"><TrialCTA location="footer" /></div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* ロゴ・説明 */}
          <div>
            <Image
              src={media.logo.path}
            unoptimized
              alt="BloomEnglish ロゴ"
              width={715}
              height={349}
              sizes="130px"
              className="h-auto w-[130px] object-contain mb-2"
            />
            <p className="text-gray-400 text-sm">
              英語を、世界とつながる力へ。Bloom Englishは、4技能をバランスよく育てます。
            </p>
          </div>

          {/* リンク */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-noto-sans-jp)' }} className="font-semibold mb-4">メニュー</h2>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block text-gray-400 hover:text-white transition">ホーム</Link>
              <Link href="/courses" className="block text-gray-400 hover:text-white transition">コース</Link>
              
              {showPrograms && <Link href="/programs" className="block text-gray-300 hover:text-white">指導内容</Link>}
              {showBlog && <Link href="/blog" className="block text-gray-300 hover:text-white">英語学習コラム</Link>}
              {showPrivacy && <Link href="/privacy" className="block text-gray-300 hover:text-white">個人情報とアクセス解析について</Link>}
              <Link href="/access" className="block text-gray-300 hover:text-white">アクセス</Link>
              <Link href="/booking" className="block text-gray-400 hover:text-white transition">予約</Link>
              <a href="https://www.instagram.com/bloomenglish2026?igsh=MWZheG1hN2owY2o1Yw==" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition">Instagram</a>
            </nav>
          </div>

          {/* 問い合わせ */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-noto-sans-jp)' }} className="font-semibold mb-4">お問い合わせ</h2>
            
            <p className="text-gray-400 text-sm mb-4">
              <strong>メール:</strong> <a href="mailto:kaoritaniguchi.bloom@gmail.com" className="break-all hover:text-white transition">kaoritaniguchi.bloom@gmail.com</a>
            </p>
            <Link href="/contact" className="inline-block bg-[#F26A1B] text-white px-4 py-2 rounded hover:bg-orange-600 transition text-sm">
              お問い合わせ
            </Link>
            <div className="mt-6">
              <h3 style={{ fontFamily: 'var(--font-noto-sans-jp)' }} className="mb-3 font-semibold">所在地</h3>
              <div className="text-gray-400">
                <LocationAddress />
              </div>
            </div>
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
