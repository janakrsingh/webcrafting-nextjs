import type { Metadata } from "next";
import { PageIntro } from "@/components/pages/page-intro";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions page for Webcrafting Digital Agency.",
  path: "/terms-of-service/",
  noIndex: true,
});

export default function TermsPage() {
  const copy = pageCopy.terms;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} breadcrumbs={[{ label: "Home", href: "/" }, { label: copy.title }]} />
      <section className="legal-pending page-gutter section-space"><h2>{copy.pendingTitle}</h2><p>{copy.pendingBody}</p></section>
    </main>
  );
}
