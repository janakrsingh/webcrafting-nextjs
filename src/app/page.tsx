import type { Metadata } from "next";
import { AgencyIntroduction } from "@/components/homepage/agency-introduction";
import { ContactCta } from "@/components/homepage/contact-cta";
import { Hero } from "@/components/homepage/hero";
import { InsightsSection } from "@/components/homepage/insights-section";
import { ProcessSection } from "@/components/homepage/process-section";
import { SelectedProjects } from "@/components/homepage/selected-projects";
import { ServicesSection } from "@/components/homepage/services-section";
import { TechnologySection } from "@/components/homepage/technology-section";
import { TestimonialsSection } from "@/components/homepage/testimonials-section";
import { WhyWebcrafting } from "@/components/homepage/why-webcrafting";
import { MotionScope } from "@/components/motion/motion-scope";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Webcrafting Digital Agency | Design & Development",
  description: "We design and develop meaningful digital experiences that help ambitious businesses build, grow and stand out.",
  path: "/",
});

export default function HomePage() {
  return (
    <main className="homepage">
      <MotionScope preset="hero"><Hero /></MotionScope>
      <MotionScope><AgencyIntroduction /></MotionScope>
      <MotionScope hover="projects"><SelectedProjects /></MotionScope>
      <MotionScope hover="services"><ServicesSection /></MotionScope>
      <MotionScope><WhyWebcrafting /></MotionScope>
      <MotionScope><ProcessSection /></MotionScope>
      <MotionScope><TechnologySection /></MotionScope>
      <MotionScope><TestimonialsSection /></MotionScope>
      <MotionScope><InsightsSection /></MotionScope>
      <MotionScope preset="footer"><ContactCta /></MotionScope>
    </main>
  );
}
