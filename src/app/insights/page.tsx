import type { Metadata } from "next";
import { InsightsBrowser } from "@/components/pages/insights-browser";
import { PageHero } from "@/components/pages/page-hero";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({ title: "Insights", description: "Notes from Webcrafting Digital Agency on web development, UI/UX design, SEO and digital strategy.", path: "/insights" });

export default function InsightsPage() {
  return (
    <main className="inner-page insights-page" id="main-content">
      <SiteBreadcrumb items={[{ name: "Insights", path: "/insights" }]} />
      <PageHero eyebrow="Insights" title="Notes on making digital work better." description="Ideas from the Webcrafting journal on design, development and search—rooted in the questions behind real digital work." index="THE JOURNAL" tone="ink" compact />
      <InsightsBrowser />
    </main>
  );
}
