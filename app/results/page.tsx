import { pageMetadata } from '@/lib/seo';
import ResultsSection from "@/components/sections/ResultsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export const metadata = { ...pageMetadata('/results', '実績・生徒の声｜Bloom English', 'Bloom Englishの実績・生徒の声のページです。掲載内容を確認中です。'), robots: { index: false, follow: true } };

export default function Results() {
  return (
    <div>
      <h1 className="sr-only">実績・生徒の声</h1>
      <ResultsSection />
      <TestimonialsSection />
    </div>
  );
}