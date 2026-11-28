export { projects, projectCategories } from "@/content/projects";
export type { Project } from "@/content/models";

import { projects } from "@/content/projects";

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug: string) {
  const project = getProject(slug);
  return project ? project.relatedProjectSlugs.map((relatedSlug) => projects.find((item) => item.slug === relatedSlug)).filter((item) => item !== undefined) : [];
}
