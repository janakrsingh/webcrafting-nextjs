"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/data/portfolio";

type PortfolioFilterProps = { projects: readonly Project[] };

export function PortfolioFilter({ projects }: PortfolioFilterProps) {
  const categories = useMemo(() => ["All", ...new Set(projects.map((project) => project.category))], [projects]);
  const [category, setCategory] = useState("All");
  const visibleProjects = category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <div className="directory-content">
      <div className="filter-bar" aria-label="Filter projects by service">
        {categories.map((item) => (
          <button key={item} type="button" className="filter-chip" aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="filter-status" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
      <ul className="directory-project-grid">
        {visibleProjects.map((project, index) => (
          <li className="directory-project" key={project.slug}>
            <Link className="directory-project__link" href={project.detailHref}>
              <span className="directory-project__image">
                <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 42vw" />
                <span className="directory-project__number">0{index + 1}</span>
              </span>
              <span className="directory-project__meta">
                <span><strong>{project.name}</strong><small>{project.category}</small></span>
                <span aria-hidden="true" className="directory-project__arrow">↗</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
