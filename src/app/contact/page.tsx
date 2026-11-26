import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/pages/page-hero";
import { ContactForm } from "@/components/pages/contact-form";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({ title: "Contact Webcrafting", description: "Tell Webcrafting Digital Agency about your project. Contact the Mumbai-based team by email or phone.", path: "/contact" });

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <main className="inner-page contact-page" id="main-content">
      <SiteBreadcrumb items={[{ name: "Contact", path: "/contact" }]} />
      <PageHero eyebrow="Contact" title="Let’s start with what you’re trying to achieve." description="Share a little about your business and project. We’ll use the first conversation to understand the goals, people and next decisions." index="GET IN TOUCH" tone="orange" compact />
      <section className="inner-section contact-layout">
        <div className="contact-information"><span className="eyebrow">Talk to Webcrafting</span><h2>A good brief starts with a conversation.</h2><p>Tell us what is changing, what is already in place and what you hope the next digital chapter will make possible.</p><div className="contact-details"><a href="mailto:hello@webcrafting.in">hello@webcrafting.in</a><a href="tel:+919867873814">+91 98678 73814</a><span>Mumbai, India</span></div><p className="contact-response-note">No response-time promise is published; the team will follow up using the details you provide.</p></div>
        <div className="contact-form-panel"><h2>Project enquiry</h2><ContactForm key={service ?? "default"} initialService={service} /></div>
      </section>
      <section className="contact-bottom"><span className="eyebrow">Prefer email?</span><p>Write directly to <Link href="mailto:hello@webcrafting.in">hello@webcrafting.in</Link>.</p></section>
    </main>
  );
}
