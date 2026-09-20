interface PricingCardProps {
  plan: string;
  price: string;
  features: string[];
}

export default function PricingCard({ plan, price, features }: PricingCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 text-center">
      <h3 className="text-2xl font-semibold mb-4">{plan}</h3>
      <div className="text-4xl font-bold text-blue-600 mb-4">{price}</div>
      <ul className="text-gray-600 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="mb-2">{feature}</li>
        ))}
      </ul>
      <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
        申し込む
      </button>
    </div>
  );
}