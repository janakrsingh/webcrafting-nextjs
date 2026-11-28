import { ArrowUpRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { SectionLabel } from "@/components/ui/section-label";
import { siteConfig } from "@/content/site-config";

export function ContactCta() {
  return (
    <section className="home-contact page-gutter" aria-labelledby="contact-title">
      <SectionLabel number="10" label="Have a good one in mind?" />
      <div className="home-contact__main">
        <h2 id="contact-title" className="display-heading">Let&apos;s make it matter.</h2>
        <a className="home-contact__action" href={homepageContent.hero.secondaryAction.href}>
          <span>Start a Project</span>
          <ArrowUpRight aria-hidden="true" size={24} />
        </a>
      </div>
      <div className="home-contact__details">
        <p>Tell us what you&apos;re building.</p>
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
      </div>
    </section>
  );
}
