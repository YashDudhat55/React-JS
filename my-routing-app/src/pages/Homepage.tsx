import HeroSection from "../components/section/HeroSection";
import StatsSection from "../components/section/StatsSection";
import FeaturesSection from "../components/section/FeaturesSection";
import PopularCoursesSection from "../components/section/PopularCoursesSection";
import CampusLifeSection from "../components/section/CampusLifeSection";
import TestimonialsSection from "../components/section/TestimonialsSection";
import CtaSection from "../components/section/CtaSection";

export default function Homepage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <PopularCoursesSection />
      <CampusLifeSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}