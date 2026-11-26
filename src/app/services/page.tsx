import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/pages/page-hero";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/service-details";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({ title: "Digital Services", description: "Explore Webcraftingâ€™s branding, UI/UX, web and mobile development, SEO and digital marketing services.", path: "/services" });

export default function ServicesPage() {
  return (
    <main className="inner-page services-index" id="main-content">
      <SiteBreadcrumb items={[{ name: "Services", path: "/services" }]} />
      <PageHero eyebrow="Services" title="The right capabilities for the work ahead." description="From a distinct identity to a connected digital product, bring strategy, design, development and growth into the same conversation." image={{ src: "/images/service-web-development-v2.webp", alt: "Web development visual from Webcrafting Digital Agency" }} index="05 DISCIPLINES" />
      <section className="inner-section services-overview">
        <div className="section-kicker"><span className="eyebrow">What we do</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">01</span></div>
        <div className="service-index-list">{services.map((service, index) => {
          const detail = serviceDetails.find((item) => item.slug === service.slug);
          return <article className={`service-index-row service-index-row--${index % 2 ? "reverse" : "forward"}`} key={service.slug}>
            <Link href={`/services/${service.slug}`} className="service-index-row__image"><Image src={service.image ?? ""} alt={`${service.title} service preview`} fill sizes="(max-width: 760px) 100vw, 45vw" /></Link>
            <div className="service-index-row__copy"><span className="eyebrow">0{index + 1} / 05</span><h2><Link href={`/services/${service.slug}`}>{service.title}</Link></h2><p>{detail?.intro}</p><ul>{service.items?.map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link" href={`/services/${service.slug}`}>Explore this service <span aria-hidden="true">â†—</span></Link></div>
          </article>;
        })}</div>
      </section>
      <section className="inner-cta"><p className="eyebrow">Not sure where to start?</p><h2>Tell us what youâ€™re trying to make possible.</h2><Link href="/contact" className="text-link">Talk to the team <span aria-hidden="true">â†—</span></Link></section>
    </main>
  );
}
