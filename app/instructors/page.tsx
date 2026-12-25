import { pageMetadata } from '@/lib/seo';
import InstructorCard from "@/components/cards/InstructorCard";
import { teachers } from "@/data/teachers";

export const metadata = { ...pageMetadata('/instructors', '講師紹介｜Bloom English', 'Bloom Englishの講師紹介ページです。指導内容についてはお問い合わせください。'), robots: { index: false, follow: true } };

export default function Instructors() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">講師紹介</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        経験豊富なネイティブ講師があなたをサポートします。
      </p>
      <h2 className="sr-only">講師一覧</h2>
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