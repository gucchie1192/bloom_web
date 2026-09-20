import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">
          <Link href="/">English Academy</Link>
        </div>
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="text-gray-700 hover:text-blue-600">ホーム</Link>
          <Link href="/courses" className="text-gray-700 hover:text-blue-600">コース</Link>
          <Link href="/instructors" className="text-gray-700 hover:text-blue-600">講師</Link>
          
          <Link href="/booking" className="text-gray-700 hover:text-blue-600">予約</Link>
          <Link href="/contact" className="text-gray-700 hover:text-blue-600">問い合わせ</Link>
        </nav>
        <div className="md:hidden">
          <button className="text-gray-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}