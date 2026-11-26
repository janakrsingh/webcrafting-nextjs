"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/pages/project-card";
import { projects } from "@/data/projects";
import type { PortfolioCategory } from "@/types/content";

const filters: { label: string; value: "all" | PortfolioCategory }[] = [
  { label: "All", value: "all" },
  { label: "Website Development", value: "website-development" },
  { label: "Ecommerce", value: "ecommerce" },
  { label: "UI/UX", value: "ui-ux" },
  { label: "Mobile Applications", value: "mobile-applications" },
  { label: "Custom Development", value: "custom-development" },
];

export function ProjectBrowser() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["value"]>("all");
  const visibleProjects = useMemo(
    () => activeFilter === "all" ? projects : projects.filter((project) => project.categories?.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <div className="project-browser">
      <div className="filter-list" role="group" aria-label="Filter projects by discipline">
        {filters.map((filter) => (
          <button type="button" key={filter.value} onClick={() => setActiveFilter(filter.value)} aria-pressed={activeFilter === filter.value}>
            {filter.label}
          </button>
        ))}
      </div>
      {visibleProjects.length ? (
        <div className="inner-project-grid">{visibleProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div>
      ) : (
        <div className="empty-state" role="status">
          <p>No published projects are currently tagged in this category.</p>
          <span>We only show work and disciplines verified in the public portfolio.</span>
        </div>
      )}
    </div>
  );
}
