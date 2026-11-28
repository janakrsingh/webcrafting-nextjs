import type { Metadata } from "next";
import { PageIntro } from "@/components/pages/page-intro";
import { siteConfig } from "@/content/site-config";
import { pageCopy } from "@/content/pages";
import { ProjectEnquiryForm } from "@/components/forms/project-enquiry-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Webcrafting Digital Agency",
  description: "Contact Webcrafting Digital Agency in Mumbai by phone or email to discuss a project.",
  path: "/contact/",
});

export default function ContactPage() {
  const copy = pageCopy.contact;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="contact-details-page page-gutter section-space">
        <div><p className="section-kicker">Quick contacts</p><h2 className="inner-section-title">Start with a conversation.</h2></div>
        <div className="contact-detail-list">
          <a href={`mailto:${siteConfig.contact.email}`}><span>Email</span><strong>{siteConfig.contact.email}</strong><span aria-hidden="true">↗</span></a>
          <a href={`tel:${siteConfig.contact.phoneHref}`}><span>Call</span><strong>{siteConfig.contact.phoneDisplay}</strong><span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="enquiry-section section-space page-gutter" aria-label="Project enquiry form"><ProjectEnquiryForm /></section>
      <p className="page-note page-gutter">Your enquiry is sent securely from the website server to Webcrafting’s verified company email address.</p>
    </main>
  );
}
