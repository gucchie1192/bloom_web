interface TestimonialCardProps {
  studentName: string;
  grade: string;
  comment: string;
  rating: number;
}

export default function TestimonialCard({ studentName, grade, comment, rating }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        {[...Array(rating)].map((_, i) => (
          <span key={i} className="text-yellow-400 text-lg">★</span>
        ))}
      </div>
      <p className="text-gray-700 mb-4 italic">&quot;{comment}&quot;</p>
      <div>
        <p className="font-semibold text-gray-800">{studentName}</p>
        <p className="text-sm text-gray-600">{grade}</p>
      </div>
    </div>
  );
}
