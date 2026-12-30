import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProgrammesSection } from "@/components/sections/ProgrammesSection";
import { ExerciseLibrary } from "@/components/sections/ExerciseLibrary";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { InstagramBanner } from "@/components/sections/InstagramBanner";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProgrammesSection />
      <ExerciseLibrary />
      <HowItWorks />
      <TrainersSection />
      <PricingSection />
      <WhyChooseUs />
      <GallerySection limit={6} />
      <TestimonialsSection />
      <FAQSection />
      <ServiceAreasSection tone="dark" compact />
      <InstagramBanner />
      <FinalCTA />
    </>
  );
}
