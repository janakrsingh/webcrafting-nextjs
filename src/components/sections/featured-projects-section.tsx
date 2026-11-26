import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export function FeaturedProjectsSection() {
  return (
    <section className="featured-work section-pad" id="featured-work" aria-labelledby="featured-work-title">
      <div className="section-kicker" data-motion="reveal">
        <span className="eyebrow">Selected work</span>
        <span className="section-kicker__rule" aria-hidden="true" />
        <span className="section-kicker__index">02 — 10</span>
      </div>
      <div className="section-heading-row">
        <h2 className="section-heading" id="featured-work-title" data-motion="reveal">Made for the work that matters.</h2>
        <p data-motion="reveal">Real digital experiences created for businesses and organizations across industries.</p>
      </div>
      <div className="project-grid" data-motion-group>
        {projects.map((project, index) => (
          <article className={`project-card project-card--${index + 1}`} data-motion-item key={project.slug}>
            <a className="project-card__image-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} website`}>
              <div className="project-card__image-wrap" data-motion-image>
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 60vw"
                  className="project-card__image"
                />
                <span className="project-card__image-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
            <div className="project-card__details">
              <div>
                <p className="project-card__industry">{project.industry}</p>
                <h3><a href={project.href} target="_blank" rel="noreferrer">{project.title}</a></h3>
                <p className="project-card__description">{project.description}</p>
              </div>
              <div className="project-card__meta">
                <span>{project.services.join(" · ")}</span>
                <a href={project.href} target="_blank" rel="noreferrer">
                  View project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="section-end-link">
        <Link href="/portfolio" className="text-link">Explore all projects <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
