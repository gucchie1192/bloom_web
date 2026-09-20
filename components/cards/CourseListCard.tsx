import Link from "next/link";

interface CourseListCardProps {
  id: string;
  title: string;
  target: string;
  description: string;
  goal: string;
  price: string;
  features: string[];
  color: "orange" | "green" | "blue";
}

const colorMap = {
  orange: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    title: "text-orange-700",
    badge: "bg-orange-100 text-orange-700",
    button: "bg-orange-500 hover:bg-orange-600 text-white",
  },
  green: {
    bg: "bg-green-50",
    border: "border-green-200",
    title: "text-green-700",
    badge: "bg-green-100 text-green-700",
    button: "bg-green-600 hover:bg-green-700 text-white",
  },
  blue: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    title: "text-blue-700",
    badge: "bg-blue-100 text-blue-700",
    button: "bg-blue-600 hover:bg-blue-700 text-white",
  },
};

export default function CourseListCard({
  id,
  title,
  target,
  description,
  goal,
  price,
  features,
  color,
}: CourseListCardProps) {
  const colors = colorMap[color];

  return (
    <div
      className={`${colors.bg} border-2 ${colors.border} rounded-2xl p-6 md:p-8 transition transform hover:shadow-lg hover:scale-[1.02]`}
    >
      <div className="mb-4">
        <h3 className={`text-xl md:text-2xl font-bold ${colors.title} mb-2`}>
          {title}
        </h3>

        <p
          className={`inline-block ${colors.badge} px-3 py-1 rounded-full text-sm font-semibold mb-3`}
        >
          {target}
        </p>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
            授業内容
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
            目標
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            {goal}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
          特徴
        </p>

        <div className="flex flex-wrap gap-2">
          {features.map((feature) => (
            <span
              key={feature}
              className="bg-white border border-gray-300 text-gray-700 px-2 py-1 rounded-full text-xs font-medium"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t pt-6">
        <p className={`text-2xl md:text-3xl font-bold ${colors.title} mb-4`}>
          {price}
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/booking"
            className={`flex-1 py-3 px-4 rounded-lg font-semibold text-center transition ${colors.button}`}
          >
            無料体験はこちら
          </Link>

          <Link
            href={`/courses/${id}`}
            className="flex-1 py-3 px-4 rounded-lg font-semibold text-center transition border-2 border-gray-400 text-gray-700 hover:bg-gray-100"
          >
            詳細を見る
          </Link>
        </div>
      </div>
    </div>
  );
}