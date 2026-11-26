import type { Metadata } from "next";
import { PageHero } from "@/components/pages/page-hero";
import { ProjectBrowser } from "@/components/pages/project-browser";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({ title: "Selected Work", description: "Explore published Webcrafting Digital Agency projects across commerce, legal services, public information and bathware.", path: "/portfolio" });

export default function PortfolioPage() {
  return (
    <main className="inner-page portfolio-page" id="main-content">
      <SiteBreadcrumb items={[{ name: "Portfolio", path: "/portfolio" }]} />
      <PageHero eyebrow="Portfolio" title="Digital work, made for real contexts." description="A selection of publicly documented websites and commerce experiences created for organizations across different industries." image={{ src: "/images/project-weeb-world.webp", alt: "Weeb World ecommerce website project" }} index="SELECTED WORK" />
      <section className="inner-section portfolio-browser-section">
        <div className="section-kicker"><span className="eyebrow">Browse by discipline</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">04 PROJECTS</span></div>
        <ProjectBrowser />
      </section>
      <section className="portfolio-note"><p>Project descriptions on this site reflect the information currently published for each project. No performance figures or unverified service claims are included.</p></section>
    </main>
  );
}
