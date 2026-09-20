import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "@/data/courses";

type CourseDetailPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }));
}

export function generateMetadata({ params }: CourseDetailPageProps) {
  const course = courses.find((item) => item.id === params.id);

  if (!course) {
    return {
      title: "コースが見つかりません | Bloom English",
    };
  }

  return {
    title: `${course.title} | Bloom English`,
    description: course.description,
  };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = courses.find((item) => item.id === params.id);

  if (!course) {
    notFound();
  }

  const mainColor = course.color === "green" ? "#5F8A32" : "#F26A1B";
  const lightColor = course.color === "green" ? "#EEF5E8" : "#FFF1E5";

  return (
    <div className="bg-[#FFFDF8]">
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20 lg:px-8">
        <Link
          href="/#courses"
          className="inline-flex items-center text-sm font-medium text-gray-600 transition hover:text-[#F26A1B]"
        >
          ← コース一覧に戻る
        </Link>

        <div className="mt-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-orange-100 sm:p-10">
          <div
            className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
            style={{ backgroundColor: lightColor, color: mainColor }}
          >
            Bloom English Course
          </div>

          <h1
            className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl"
            style={{ color: mainColor }}
          >
            {course.title}
          </h1>

          <p className="mt-6 text-lg leading-9 text-gray-700">
            {course.description}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-[#FFF8EC] p-6">
              <h2 className="text-xl font-semibold text-[#222222]">
                対象
              </h2>
              <p className="mt-4 leading-8 text-gray-700">
                {course.target}
              </p>
            </div>

            <div className="rounded-3xl bg-[#FFF8EC] p-6">
              <h2 className="text-xl font-semibold text-[#222222]">
                目標
              </h2>
              <p className="mt-4 leading-8 text-gray-700">
                {course.goal}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-[#222222]">
              このコースの特徴
            </h2>

            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {course.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-2xl bg-white p-5 text-center text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-100"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-[#222222]">
              学習内容
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {(course.curriculum ?? course.features).map((item) => (                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-[#FFFDF8] px-5 py-4 text-gray-700 ring-1 ring-orange-100"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: mainColor }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-[2rem] bg-[#FFF8EC] p-8 text-center">
            <h2 className="text-2xl font-semibold text-[#222222]">
              まずは無料体験でご相談ください
            </h2>
            <p className="mt-4 text-gray-700">
              学習目的や現在の英語力に合わせて、最適な学習プランをご提案します。
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#F26A1B] px-8 py-4 font-semibold text-white shadow-md transition hover:bg-[#d95712]"
              >
                無料体験はこちら
                <span className="ml-3">›</span>
              </Link>

              <Link
                href="/#courses"
                className="inline-flex items-center justify-center rounded-full border border-[#5F8A32] bg-white px-8 py-4 font-semibold text-[#5F8A32] transition hover:bg-[#EEF5E8]"
              >
                他のコースを見る
                <span className="ml-3">›</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}