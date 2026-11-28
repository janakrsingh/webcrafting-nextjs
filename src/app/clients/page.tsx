import type { Metadata } from "next";
import { PageIntro } from "@/components/pages/page-intro";
import { PortfolioFilter } from "@/components/pages/portfolio-filter";
import { projects } from "@/data/portfolio";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Selected Projects",
  description: "Browse featured Webcrafting projects by service category.",
  path: "/clients/",
});

export default function PortfolioPage() {
  const copy = pageCopy.portfolio;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Selected work" }]} />
      <section className="page-gutter section-space" aria-label="Featured projects"><PortfolioFilter projects={projects} /></section>
    </main>
  );
}
