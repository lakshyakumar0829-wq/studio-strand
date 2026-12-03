import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { MaterialsMoodSection } from "@/components/sections/MaterialsMoodSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PressAwardsSection } from "@/components/sections/PressAwardsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PhilosophySection />
      <FeaturedProjectsSection />
      <ServicesSection />
      <ProcessSection />
      <MaterialsMoodSection />
      <TestimonialsSection />
      <PressAwardsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
