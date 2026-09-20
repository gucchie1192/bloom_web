import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          英語力を飛躍的に向上させる
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          プロの講師と最新のメソッドで、あなたの英語学習をサポートします。
        </p>
        <Link href="/courses" className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          コースを見る
        </Link>
      </div>
    </section>
  );
}