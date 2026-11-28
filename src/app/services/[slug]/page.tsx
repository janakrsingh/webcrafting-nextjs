import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/pages/page-intro";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import { homepageContent } from "@/data/homepage";
import { pageCopy } from "@/content/pages";
import { createPageMetadata, jsonLd, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/content/site-config";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service not found" };
  const description = serviceDetails[service.slug as keyof typeof serviceDetails].description;
  return createPageMetadata({ title: `${service.title} Services`, description, path: service.href, image: "/images/projects/weeb-world.webp" });
}

export default async function ServiceDetailPage({ params }: RouteProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const detail = serviceDetails[service.slug as keyof typeof serviceDetails];
  const copy = pageCopy.serviceDetail;

  return (
    <main className="inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: detail.description,
        url: absoluteUrl(service.href),
        provider: { "@type": "Organization", "@id": `${siteConfig.origin}/#organization`, name: siteConfig.name, url: siteConfig.origin },
        areaServed: { "@type": "City", name: siteConfig.location },
      })} />
      <PageIntro eyebrow={copy.eyebrow} title={service.title} description={detail.description} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: service.title }]} />
      <section className="inner-split page-gutter section-space">
        <div><p className="section-kicker">{copy.offeringsEyebrow}</p><h2 className="inner-section-title">{copy.offeringsTitle}</h2></div>
        <ul className="offering-list">{detail.offerings.map((offering, index) => <li key={offering}><span>0{index + 1}</span><strong>{offering}</strong></li>)}</ul>
      </section>
      {service.slug === "seo" ? <section className="editorial-dark section-space page-gutter"><div className="inner-split inner-split--dark"><div><p className="section-kicker">{copy.seoWhyEyebrow}</p><h2 className="inner-section-title">{copy.seoWhyTitle}</h2></div><div className="inner-copy"><p>Webcrafting’s source page describes SEO as a way to build visibility, trust and consistent traffic over time.</p><h3>{copy.seoApproachTitle}</h3><p>The agency describes combining research, technical expertise and ongoing optimization to keep websites aligned with search changes.</p></div></div></section> : null}
      <section className="process-section section-space page-gutter"><div className="inner-split"><div><p className="section-kicker">{copy.processEyebrow}</p><h2 className="inner-section-title">{copy.processTitle}</h2></div><ol className="offering-list">{homepageContent.process.map((step, index) => <li key={step.title}><span>0{index + 1}</span><strong>{step.title}</strong></li>)}</ol></div></section>
      <section className="inner-link-band page-gutter"><p className="section-kicker">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2><Link href="/contact/" className="inline-arrow">{copy.contactLink} <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
