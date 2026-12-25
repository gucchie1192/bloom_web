import Image from "next/image";
interface CourseCardProps {
  title: string;
  description: string;
  price: string;
  image?: string;
  level: string;
  duration: string;
}

export default function CourseCard({ title, description, price, image, level, duration }: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {image && <Image unoptimized width={1200} height={800} src={image} alt={title} className="w-full h-48 object-cover" />}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">{level}</span>
        </div>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-2xl font-bold text-blue-600">{price}</p>
            <p className="text-xs text-gray-500">期間: {duration}</p>
          </div>
        </div>
      </div>
    </div>
  );
}