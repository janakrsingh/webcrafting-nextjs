import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHero } from "@/components/pages/page-hero";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { ProjectCard } from "@/components/pages/project-card";
import { projects } from "@/data/projects";
import type { ServiceDetail } from "@/types/content";

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const relatedProjects = projects.filter((project) => service.projectSlugs.includes(project.slug));
  return (
    <main className={`inner-page service-detail service-detail--${service.accent}`} id="main-content">
      <SiteBreadcrumb items={[{ name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }]} />
      <PageHero eyebrow={service.title} title={service.heroTitle} description={service.summary} image={{ src: service.image, alt: `${service.title} at Webcrafting Digital Agency` }} index="01 / 05" tone={service.accent} />

      <section className="inner-section service-overview">
        <div className="section-kicker"><span className="eyebrow">The opportunity</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">01</span></div>
        <div className="service-overview__grid"><h2>{service.title} shaped around what comes next.</h2><p>{service.intro}</p></div>
      </section>

      <section className="inner-section service-benefits">
        <div className="section-kicker"><span className="eyebrow">Business benefits</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">02</span></div>
        <div className="benefit-grid">{service.benefits.map((benefit, index) => <article key={benefit.title}><span>0{index + 1}</span><h3>{benefit.title}</h3><p>{benefit.description}</p></article>)}</div>
      </section>

      <section className="inner-section service-scope">
        <div className="section-kicker"><span className="eyebrow">Scope of work</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">03</span></div>
        <div className="service-scope__grid"><h2>What the work can include.</h2><ul>{service.scope.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul></div>
      </section>

      <section className="inner-section service-approach">
        <div className="section-kicker"><span className="eyebrow">Our approach</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">04</span></div>
        <h2>A considered process, shaped by the brief.</h2>
        <ol className="approach-steps">{service.approach.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
      </section>

      <section className="inner-section service-work">
        <div className="section-kicker"><span className="eyebrow">Selected work</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">05</span></div>
        {relatedProjects.length ? <>
          <div className="service-work__heading"><h2>Published work in this area.</h2><p>Project links and descriptions reflect the work currently documented in the public portfolio.</p></div>
          <div className="inner-project-grid">{relatedProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div>
        </> : <div className="service-work__empty"><h2>Explore our published work.</h2><p>We do not currently have a public case study specifically tagged to {service.title}. Visit the portfolio to see verified projects across the agency.</p><Link href="/portfolio" className="text-link">Browse portfolio <span aria-hidden="true">↗</span></Link></div>}
      </section>

      <section className="inner-section service-faq" aria-labelledby="service-faq-title">
        <div className="section-kicker"><span className="eyebrow">Questions</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">FAQ</span></div>
        <div className="service-faq__grid"><h2 id="service-faq-title">A few useful details.</h2><div>{service.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></div>
      </section>

      <section className="service-contact-band">
        <div><span className="eyebrow">The next step</span><h2>Let’s talk about the right scope for your project.</h2></div>
        <ArrowLink href={`/contact?service=${encodeURIComponent(service.title)}`} variant="primary">Discuss {service.title}</ArrowLink>
      </section>
    </main>
  );
}
