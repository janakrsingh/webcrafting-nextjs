import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className={`inner-project-card inner-project-card--${index % 2 ? "offset" : "standard"}`}>
      <Link href={`/portfolio/${project.slug}`} className="inner-project-card__image" aria-label={`Read the ${project.title} project overview`}>
        <Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
        <span className="inner-project-card__arrow" aria-hidden="true">↗</span>
      </Link>
      <div className="inner-project-card__meta"><span>{project.industry}</span><span>{project.services.join(" · ")}</span></div>
      <h2><Link href={`/portfolio/${project.slug}`}>{project.title}</Link></h2>
      <p>{project.description}</p>
    </article>
  );
}
