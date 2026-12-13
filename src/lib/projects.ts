import { projects, type Project } from "@/data/projects";

export const statusLabels = {
  live: "Live",
  completed: "Completed",
  "in-progress": "In progress",
  prototype: "Prototype",
} as const;

export function getPublished(): { featured: Project[]; rest: Project[] } {
  const published = projects.filter((p) => p.published);
  return {
    featured: published.filter((p) => p.featured),
    rest: published.filter((p) => !p.featured),
  };
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.published && p.detail);
}

export function getDetailSlugs(): string[] {
  return projects.filter((p) => p.published && p.detail).map((p) => p.slug);
}
