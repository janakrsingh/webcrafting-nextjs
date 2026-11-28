import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/pages/page-intro";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Digital Agency Services",
  description: "Explore Webcrafting's listed branding, UI/UX, web development, mobile app and SEO services.",
  path: "/services/",
});

export default function ServicesPage() {
  const copy = pageCopy.services;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.description} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <section className="service-directory page-gutter section-space" aria-label="Services">
        {services.map((service, index) => (
          <article className="service-directory__item" key={service.slug}>
            <span className="service-directory__index">0{index + 1}</span>
            <div><h2><Link href={service.href}>{service.title}<span aria-hidden="true"> ↗</span></Link></h2><p>{serviceDetails[service.slug as keyof typeof serviceDetails].description}</p><ul>{serviceDetails[service.slug as keyof typeof serviceDetails].offerings.map((offering) => <li key={offering}>{offering}</li>)}</ul></div>
          </article>
        ))}
      </section>
    </main>
  );
}
