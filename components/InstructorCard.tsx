import Image from "next/image";
interface InstructorCardProps {
  name: string;
  bio: string;
  image: string;
}

export default function InstructorCard({ name, bio, image }: InstructorCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden text-center">
      <Image unoptimized width={1200} height={800} src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-gray-600">{bio}</p>
      </div>
    </div>
  );
}