import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/pages/page-hero";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { technologies } from "@/data/homepage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({ title: "About Webcrafting", description: "Meet Webcrafting Digital Agency: a creative technology partner bringing strategy, design and development together.", path: "/about-us" });

const capabilities = ["Branding", "UI/UX design", "Web development", "Mobile application development", "SEO and digital marketing"];

export default function AboutPage() {
  return (
    <main className="inner-page" id="main-content">
      <SiteBreadcrumb items={[{ name: "About", path: "/about-us" }]} />
      <PageHero eyebrow="About us" title="Creative thinking. Technical care. Work with a purpose." description="Webcrafting Digital Agency brings strategy, design and development together to help businesses create thoughtful digital experiences." image={{ src: "/images/project-fsib.webp", alt: "Published website project from Webcrafting Digital Agency" }} index="01 / ABOUT" />
      <section className="inner-section about-story">
        <div className="section-kicker"><span className="eyebrow">Our story</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">01</span></div>
        <div className="about-story__grid"><h2>Built to help partners adapt and move forward.</h2><div><p>Webcrafting was founded in 2017 with a mission to help partners adapt and accelerate through a changing digital landscape.</p><p>Today, the agency works across brand identity, digital product design, websites, mobile applications and digital growth—connecting the choices made in each discipline to the needs of the business.</p></div></div>
      </section>
      <section className="about-purpose">
        <div className="about-purpose__statement"><span className="eyebrow">Our mission</span><h2>Make digital work more useful for the people and businesses it serves.</h2></div>
        <div className="about-purpose__note"><span className="eyebrow">Our approach</span><p>We begin by listening, then make the problem and priorities clear. From there we bring creative direction and technical choices together, review the work collaboratively, and stay available through launch and support.</p></div>
      </section>
      <section className="inner-section about-capabilities">
        <div className="section-kicker"><span className="eyebrow">Capabilities</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">02</span></div>
        <h2>One connected team of disciplines.</h2>
        <ul className="about-capabilities__list">{capabilities.map((capability, index) => <li key={capability}><span>0{index + 1}</span>{capability}<Link href={`/services/${["branding", "ui-ux-design", "web-development", "mobile-app", "seo"][index]}`} aria-label={`Explore ${capability}`}>↗</Link></li>)}</ul>
      </section>
      <section className="about-team">
        <div className="section-kicker"><span className="eyebrow">People and practice</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">03</span></div>
        <div className="about-team__grid"><h2>Different skills, working toward one clear outcome.</h2><p>The agency describes its team expertise across design, development and user experience. Individual team names and biographies have not been supplied for this redesign, so this page focuses on the disciplines rather than adding unverified profiles.</p></div>
        <div className="about-team__disciplines"><span>Design</span><span>Development</span><span>User experience</span></div>
      </section>
      <section className="inner-section about-tech">
        <div className="section-kicker"><span className="eyebrow">Technology</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">04</span></div>
        <div className="about-tech__grid"><h2>Technology chosen to fit the work.</h2><div className="technology-chips">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
      </section>
      <section className="inner-cta"><p className="eyebrow">Work with Webcrafting</p><h2>Have a project that needs both clarity and craft?</h2><Link href="/contact" className="text-link">Start a conversation <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
