import HeroSection from "@/components/sections/HeroSection";
import SummerBanner from "@/components/SummerBanner";
import FeatureSection from "@/components/sections/FeatureSection";
import CourseSection from "@/components/sections/CourseSection";
import TeacherSection from "@/components/sections/TeacherSection";
import ResultsSection from "@/components/sections/ResultsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactCTA from "@/components/sections/ContactCTA";

export const metadata = {
  title: "Bloom English - 英語を、世界とつながる力へ。",
  description: "Bloom Englishは、読む・書く・聞く・話すの4技能を通して、試験の先につながる英語力を育てます。無料体験実施中。",
};

export default function Home() {
  return (
    <>
      <SummerBanner />
      <HeroSection />
      <FeatureSection />
      <CourseSection />
      <TeacherSection />
      <ResultsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
