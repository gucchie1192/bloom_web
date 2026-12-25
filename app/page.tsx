import LatestArticles from '@/components/sections/LatestArticles';
import ProgramSection from '@/components/sections/ProgramSection';
import { pageMetadata, homeTitle, homeDescription } from '@/lib/seo';
import HeroSection from "@/components/sections/HeroSection";
import CourseSection from "@/components/sections/CourseSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactCTA from "@/components/sections/ContactCTA";

export const metadata = pageMetadata('/', homeTitle, homeDescription);

export default function Home() {
  return (
    <>
      <HeroSection />
      <CourseSection />
      <TestimonialsSection />
      <ProgramSection />
      <LatestArticles />
      <ContactCTA />
    </>
  );
}
