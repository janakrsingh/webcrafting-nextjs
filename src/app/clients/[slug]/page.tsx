import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { projects, getProject, getRelatedProjects } from "@/data/portfolio";
import { pageCopy } from "@/content/pages";
import { createPageMetadata } from "@/lib/seo";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return createPageMetadata({
    title: `${project.name} — ${project.category}`,
    description: `Featured ${project.category.toLowerCase()} project for ${project.name}, listed by Webcrafting Digital Agency.`,
    path: project.detailHref,
    image: project.image,
    noIndex: true,
  });
}

export default async function ProjectDetailPage({ params }: RouteProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = getRelatedProjects(slug);
  const copy = pageCopy.projectDetail;

  return (
    <main className="inner-page">
      <header className="detail-hero page-gutter">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Selected work", href: "/clients/" }, { label: project.name }]} />
        <p className="inner-hero__eyebrow">{project.category}</p>
        <h1 className="inner-hero__title">{project.name}</h1>
        <a className="inline-arrow" href={project.href} target="_blank" rel="noreferrer">{copy.visitLink} <span aria-hidden="true">↗</span></a>
      </header>
      <div className="project-detail-image page-gutter">{project.gallery.map((image, index) => <div key={image}><Image src={image} alt={index === 0 ? project.imageAlt : `${project.name} project gallery ${index + 1}`} fill priority={index === 0} sizes="(max-width: 767px) 100vw, 92vw" /></div>)}</div>
      <section className="inner-split page-gutter section-space">
        <div><p className="section-kicker">{copy.overviewEyebrow}</p><h2 className="inner-section-title">Featured {project.category.toLowerCase()} work.</h2></div>
        <div className="inner-copy"><p>{project.description}</p><p>More detailed case-study copy was not present in the source material available for this rebuild. Client results and project claims have not been added.</p></div>
      </section>
      <section className="detail-facts page-gutter">
        <div><h2>{copy.scopeTitle}</h2><p>{project.scope.length ? project.scope.join(" · ") : copy.missingDetail}</p></div>
        <div><h2>{copy.technologyTitle}</h2><p>{project.technologies.length ? project.technologies.join(" · ") : copy.missingDetail}</p></div>
      </section>
      <section className="related-section section-space page-gutter"><p className="section-kicker">{copy.relatedEyebrow}</p><h2 className="inner-section-title">{copy.relatedTitle}</h2><div className="related-grid">{related.map((item) => <Link className="related-project" href={item.detailHref} key={item.slug}><span>{item.category}</span><strong>{item.name}</strong><span aria-hidden="true">↗</span></Link>)}</div></section>
    </main>
  );
}
