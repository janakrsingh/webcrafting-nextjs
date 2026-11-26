import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/arrow-link";
import { SiteBreadcrumb } from "@/components/seo/site-breadcrumb";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? pageMetadata({ title: `${project.title} — Project`, description: project.description, path: `/portfolio/${project.slug}`, image: project.image }) : { robots: { index: false, follow: false } };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <main className="inner-page case-study" id="main-content">
      <SiteBreadcrumb items={[{ name: "Portfolio", path: "/portfolio" }, { name: project.title, path: `/portfolio/${project.slug}` }]} />
      <section className="case-hero">
        <div className="case-hero__intro"><p className="eyebrow"><Link href="/portfolio">Portfolio</Link><span aria-hidden="true">/</span>{project.industry}</p><span className="case-hero__services">{project.services.join(" · ")}</span><h1>{project.title}</h1><p>{project.description}</p><a className="text-link" href={project.href} target="_blank" rel="noreferrer">Visit live website <span aria-hidden="true">↗</span></a></div>
        <div className="case-hero__image"><Image src={project.image} alt={project.alt} fill priority sizes="(max-width: 760px) 100vw, 90vw" /></div>
      </section>
      <section className="inner-section case-overview">
        <div className="section-kicker"><span className="eyebrow">Project overview</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">01</span></div>
        <div className="case-overview__grid"><h2>A public-facing experience for {project.industry.toLowerCase()}.</h2><div><p>{project.description}</p><p>This case page is based on the public project listing and the live website. It describes the visible project context without adding unpublished objectives, implementation details or performance claims.</p></div></div>
      </section>
      <section className="case-scope">
        <div><span className="eyebrow">Published scope</span><h2>What is documented.</h2></div>
        <ul>{project.services.map((service) => <li key={service}>{service}</li>)}</ul>
      </section>
      <section className="case-context inner-section">
        <div className="section-kicker"><span className="eyebrow">In context</span><span className="section-kicker__rule" aria-hidden="true" /><span className="section-kicker__index">02</span></div>
        <div className="case-context__grid"><h2>See the experience in its current form.</h2><p>The project image is a captured view of the published website. Visit the live experience for its current content and functionality.</p><ArrowLink href={project.href} external>Visit {project.title}</ArrowLink></div>
      </section>
      <section className="inner-cta"><p className="eyebrow">Start a project</p><h2>Working on a similar digital challenge?</h2><Link href="/contact" className="text-link">Discuss your project <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
