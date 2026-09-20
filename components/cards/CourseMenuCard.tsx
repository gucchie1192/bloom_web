import Link from "next/link";
import { ArrowRight, Globe2, GraduationCap, UserRound } from "lucide-react";
import { Course } from "@/data/courses";

const iconMap = {
  globe: Globe2,
  graduation: GraduationCap,
  user: UserRound,
};

const colorStyles = {
  orange: {
    ring: "bg-[#FFF2E5] text-[#F26A1B] border-[#F26A1B] hover:bg-[#FFF1E5]",
    text: "text-[#F26A1B]",
    button: "border-[#F26A1B] text-[#F26A1B] hover:bg-[#FFF2E5]",
  },
  green: {
    ring: "bg-[#EEF5E8] text-[#5F8A32] border-[#5F8A32] hover:bg-[#ECF6E3]",
    text: "text-[#5F8A32]",
    button: "border-[#5F8A32] text-[#5F8A32] hover:bg-[#EEF5E8]",
  },
};

interface CourseMenuCardProps {
  course: Course;
}

export default function CourseMenuCard({ course }: CourseMenuCardProps) {
  const Icon = iconMap[course.icon];
  const styles = colorStyles[course.color];

  return (
    <div className="group flex h-full min-h-[26rem] flex-col justify-between rounded-[2rem] bg-white border border-slate-200 p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div>
        <div className={`inline-flex h-16 w-16 items-center justify-center rounded-full border ${styles.ring} mb-6`}>
          <Icon className="h-7 w-7" />
        </div>
        <div className={`h-1 w-16 rounded-full ${course.color === "orange" ? "bg-[#F26A1B]" : "bg-[#5F8A32]"} mb-4`} />
        <h3 className="text-2xl font-semibold text-[#222222] mb-4">{course.title}</h3>
        <p className="text-gray-600 leading-7">{course.description}</p>
      </div>

      <div className="mt-8">
        <Link
          href={course.href}
          className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${styles.button}`}
        >
          コース詳細を見る
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
