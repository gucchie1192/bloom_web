import Image from "next/image";
interface InstructorCardProps {
  name: string;
  bio: string;
  image: string;
  specialization: string;
}

export default function InstructorCard({ name, bio, image, specialization }: InstructorCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition text-center">
      <Image unoptimized width={1200} height={800} src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{name}</h3>
        <p className="text-sm text-blue-600 font-medium mb-3">{specialization}</p>
        <p className="text-gray-600 text-sm">{bio}</p>
      </div>
    </div>
  );
}