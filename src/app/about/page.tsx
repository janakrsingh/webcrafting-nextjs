import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/pages/page-intro";
import { homepageContent } from "@/data/homepage";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Webcrafting Digital Agency",
  description: "Learn how Webcrafting brings design, technology and strategy together to create memorable brand experiences and digital products.",
  path: "/about/",
});

export default function AboutPage() {
  const about = pageCopy.about;
  return (
    <main className="inner-page">
      <PageIntro eyebrow={about.eyebrow} title={about.title} description={about.description} breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
      <section className="inner-split page-gutter section-space">
        <div><p className="section-kicker">Our perspective</p><h2 className="inner-section-title">Design, technology and strategy—working together.</h2></div>
        <div className="inner-copy"><p>Webcrafting is a creative digital agency building memorable brand experiences, engaging websites, and growth-driven digital products.</p><p>The source website describes its approach through data-inspired creativity, brand visibility, meaningful engagement and conversion-focused design. We have retained that verified positioning without carrying over statistics whose current accuracy is not confirmed.</p><Link className="inline-arrow" href="/services/">Explore our services <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="editorial-dark section-space page-gutter">
        <div className="inner-split inner-split--dark"><div><p className="section-kicker">{about.capabilitiesEyebrow}</p><h2 className="inner-section-title">{about.capabilitiesTitle}</h2></div><ol className="editorial-list">{about.capabilities.map(({ title, body }, index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></div>
      </section>
      <section className="inner-link-band page-gutter"><p className="section-kicker">How we work</p><h2>From first conversation to launch.</h2><p>{homepageContent.process.map((step) => step.title).join(" · ")}</p><Link href="/contact/" className="inline-arrow">Start a conversation <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
