import CourseListCard from "@/components/cards/CourseListCard";
import { courses } from "@/data/courses";

export default function PricingSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-900">コース一覧</h2>
          <p className="text-center text-gray-600 mb-12 text-base md:text-lg">あなたのレベルと目標に合ったコースをお選びください</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {courses.map((course) => (
              <CourseListCard
                key={course.id}
                id={course.id}
                title={course.title}
                target={course.target}
                description={course.description}
                goal={course.goal}
                price={course.price}
                features={course.features}
                color={course.color}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}