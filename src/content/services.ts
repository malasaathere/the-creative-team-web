import data from "./data/services.json";
import type { Service, ServiceSlug } from "./types";

/** Edited in the studio (/studio/). The words, prices and pictures live in ./data/services.json. */
export const services = data.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") })) as unknown as Service[];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceOrThrow(slug: ServiceSlug) {
  const s = getService(slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

export function nextService(slug: ServiceSlug) {
  const i = services.findIndex((s) => s.slug === slug);
  return services[(i + 1) % services.length];
}
