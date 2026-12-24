import Image from "next/image";
interface CourseCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
}

export default function CourseCard({ title, description, price, image }: CourseCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <Image unoptimized width={1200} height={800} src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="text-2xl font-bold text-blue-600">{price}</div>
      </div>
    </div>
  );
}