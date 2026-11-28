import type { Metadata } from "next";
import { PageIntro } from "@/components/pages/page-intro";
import { InsightFilter } from "@/components/pages/insight-filter";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Insights and Journal",
  description: "Read Webcrafting insights on development, user experience, SEO and digital practice.",
  path: "/insights/",
});

export default function InsightsPage() {
  const copy = pageCopy.insights;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <section className="page-gutter section-space" aria-label="Articles"><InsightFilter /></section>
    </main>
  );
}
