import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-lg font-bold mb-4 md:mb-0">English Academy</div>
          <nav className="flex space-x-6 mb-4 md:mb-0">
            <Link href="/" className="hover:text-blue-400">ホーム</Link>
            <Link href="/courses" className="hover:text-blue-400">コース</Link>
            <Link href="/instructors" className="hover:text-blue-400">講師</Link>
            
            <a href="https://www.instagram.com/bloomenglish2026?igsh=MWZheG1hN2owY2o1Yw==" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">Instagram</a>
            <Link href="/booking" className="hover:text-blue-400">予約</Link>
            <Link href="/contact" className="hover:text-blue-400">問い合わせ</Link>
          </nav>
          <div className="text-sm">
            © 2026 English Academy. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}