import CourseMenuCard from "@/components/cards/CourseMenuCard";
import { courseMenuItems } from "@/data/courses";
import Link from "next/link";

export default function CourseSection() {
  return (
    <section id="courses" className="deferred-section scroll-mt-24 bg-[#FFFDF8] py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#5F8A32] mb-4">
            コース一覧
          </p>
          <div className="mx-auto h-1 w-20 rounded-full bg-[#F26A1B] mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#5F8A32]">コース一覧</h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-8">
            あなたの目標に合わせて、最適なコースをお選びいただけます。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {courseMenuItems.map((course) => (
            <CourseMenuCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center rounded-full border border-[#5F8A32] bg-white px-8 py-3 text-sm font-semibold text-[#5F8A32] transition hover:bg-[#EEF5E8]"
          >
            すべてのコースを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
