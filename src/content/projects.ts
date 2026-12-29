import data from "./data/projects.json";
import type { Project, ServiceSlug } from "./types";

/** Edited in the studio (/studio/). The words, prices and pictures live in ./data/projects.json. */
export const projects = data as unknown as Project[];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** True when the project belongs under a service. */
export function inCategory(p: Project, category: string) {
  return p.service === category || !!p.alsoIn?.includes(category as ServiceSlug);
}

export function projectsForService(service: string) {
  return projects.filter((p) => inCategory(p, service));
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
