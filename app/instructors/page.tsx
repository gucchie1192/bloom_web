import InstructorCard from "@/components/cards/InstructorCard";
import { teachers } from "@/data/teachers";

export const metadata = {
  title: "講師紹介 - English Academy",
  description: "経験豊富なネイティブ講師が、あなたの英語学習をサポート。",
};

export default function Instructors() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">講師紹介</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        経験豊富なネイティブ講師があなたをサポートします。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teachers.map((teacher) => (
          <InstructorCard
            key={teacher.id}
            name={teacher.name}
            bio={teacher.bio}
            image={teacher.image}
            specialization={teacher.specialization}
          />
        ))}
      </div>
    </div>
  );
}