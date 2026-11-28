import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionLabel } from "@/components/ui/section-label";

export function SelectedProjects() {
  return (
    <section id="selected-work" className="selected-work section-space page-gutter" aria-labelledby="selected-work-title">
      <div className="selected-work__heading">
        <SectionLabel number="03" label="Selected work" />
        <div className="selected-work__title-row">
          <h2 id="selected-work-title" className="display-heading">Work that works.</h2>
          <ButtonLink href="/clients/" variant="text" icon={<ArrowUpRight aria-hidden="true" size={18} />}>
            View all projects
          </ButtonLink>
        </div>
      </div>

      <ul className="project-grid">
        {homepageContent.selectedProjects.map((project, index) => (
          <li className={`project-item ${project.layout}`} key={project.name}>
            <a
              className="project-item__link"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="project-item__image-wrap">
                <Image
                  className="project-item__image"
                  src={project.image}
                  alt={project.imageAlt}
                  width={525}
                  height={535}
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 60vw, 55vw"
                />
                <span className="project-item__index" aria-hidden="true">0{index + 1}</span>
                <span className="project-item__visit" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </span>
              <span className="project-item__meta">
                <span className="project-item__name">{project.name}</span>
                <span className="project-item__category">{project.category}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
