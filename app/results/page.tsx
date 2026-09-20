import ResultsSection from "@/components/sections/ResultsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export const metadata = {
  title: "実績・生徒の声 - English Academy",
  description: "1,200人以上の卒業生。目標達成率85%。スコアアップ実績多数。",
};

export default function Results() {
  return (
    <div>
      <ResultsSection />
      <TestimonialsSection />
    </div>
  );
}