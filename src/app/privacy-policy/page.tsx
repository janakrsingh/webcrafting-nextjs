import type { Metadata } from "next";
import { PageIntro } from "@/components/pages/page-intro";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy page for Webcrafting Digital Agency.",
  path: "/privacy-policy/",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  const copy = pageCopy.privacy;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} breadcrumbs={[{ label: "Home", href: "/" }, { label: copy.title }]} />
      <section className="legal-pending page-gutter section-space"><h2>{copy.pendingTitle}</h2><p>{copy.pendingBody}</p></section>
    </main>
  );
}
