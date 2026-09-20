import CourseCard from "@/components/cards/CourseCard";
import { courses } from "@/data/courses";

export const metadata = {
  title: "コース一覧 - Bloom English",
  description: "4技能、IELTS、個別サポートなど、目的に合わせた最適な英語コースを提供します。",
};

export default function Courses() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">コース一覧</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        あなたのレベルと目標に合ったコースを選択できます。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            description={course.description}
            price={course.price}
            image={course.image}
            level={course.level}
            duration={course.duration}
          />
        ))}
      </div>
    </div>
  );
}