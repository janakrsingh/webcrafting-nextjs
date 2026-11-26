import "./home.css";
import { HomeMotion } from "@/components/animations/home-motion";
import { AgencyIntroSection } from "@/components/sections/agency-intro-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InsightsSection } from "@/components/sections/insights-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyWebcraftingSection } from "@/components/sections/why-webcrafting-section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Website Design & Development Agency in Mumbai",
  description: "Webcrafting Digital Agency in Mumbai brings strategy, design and development together to create thoughtful digital experiences for businesses.",
  path: "/",
});

export default function HomePage() {
  return (
    <HomeMotion>
      <HeroSection />
      <AgencyIntroSection />
      <FeaturedProjectsSection />
      <ServicesSection />
      <WhyWebcraftingSection />
      <ProcessSection />
      <TechnologySection />
      <TestimonialsSection />
      <InsightsSection />
      <ContactSection />
    </HomeMotion>
  );
}
