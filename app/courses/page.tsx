import { pageMetadata } from '@/lib/seo';
import CourseMenuCard from "@/components/cards/CourseMenuCard";
import { courseMenuItems } from "@/data/courses";

export const metadata = pageMetadata('/courses', 'コース一覧 - Bloom English', '英検・定期テスト対策の4技能総合、IELTS・アカデミック英語、動画で学ぶ英語イマージョンの3コースをご紹介します。');

export default function Courses() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">コース一覧</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        あなたのレベルと目標に合ったコースを選択できます。
      </p>
      <h2 className="sr-only">受講できるコース</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {courseMenuItems.map((course) => (
          <CourseMenuCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}