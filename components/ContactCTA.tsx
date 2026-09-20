import Link from 'next/link';

export default function ContactCTA() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">お問い合わせ</h2>
        <p className="text-xl text-gray-600 mb-8">
          ご質問やお申し込みはこちらから。
        </p>
        <Link href="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
          問い合わせる
        </Link>
      </div>
    </section>
  );
}