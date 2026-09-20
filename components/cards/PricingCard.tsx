import Link from 'next/link';

interface PricingCardProps {
  plan: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export default function PricingCard({ plan, price, features, isPopular }: PricingCardProps) {
  return (
    <div className={`rounded-lg overflow-hidden transition transform hover:scale-105 ${isPopular ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-600' : 'bg-white text-gray-800 shadow-md'}`}>
      <div className="p-8">
        {isPopular && (
          <div className="mb-4 inline-block bg-yellow-400 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
            おすすめ
          </div>
        )}
        <h3 className="text-2xl font-semibold mb-2">{plan}</h3>
        <div className="text-4xl font-bold mb-6">{price}</div>
        <ul className={`space-y-3 mb-8 text-sm ${isPopular ? 'text-blue-100' : 'text-gray-600'}`}>
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="mr-3 text-lg">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Link href="/booking" className={`block w-full py-3 px-4 rounded font-semibold text-center transition ${isPopular ? 'bg-white text-blue-600 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          申し込む
        </Link>
      </div>
    </div>
  );
}