import InstructorCard from "@/components/cards/InstructorCard";
import { teachers } from "@/data/teachers";
import Link from "next/link";

export default function TeacherSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">講師紹介</h2>
        <p className="text-center text-gray-600 mb-12">経験豊富なネイティブ講師があなたをサポート</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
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

        <div className="text-center">
          <Link href="/instructors" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition inline-block">
            全講師を見る
          </Link>
        </div>
      </div>
    </section>
  );
}