import data from "./data/home.json";
import order from "./data/services.json";
import type { MediaRef, ServiceSlug } from "./types";

export type Craft = {
  slug: ServiceSlug;
  label: string;
  /** Services section and the hero's orbiting cards. */
  tile: MediaRef;
  /** The card in "Work we love looking at". */
  work: { title: string; href: string; media: MediaRef };
};

/** Pictures and links for the home page, edited in the studio (/studio/) and stored in ./data/home.json. */
const home = data as unknown as {
  portrait: MediaRef;
  crafts: Craft[];
  arch: MediaRef[][];
  concepts: Record<"event" | "wedding" | "shop" | "portfolio", MediaRef>;
};

export const heroPortrait = home.portrait;

/** One per service, in the same order as the services. */
export const crafts = order.map((s) => home.crafts.find((c) => c.slug === s.slug)!);

/** The columns that form the arch above the client quotes. */
export const arch = home.arch;

/** Concept sites in the fanned stack (not client work). */
export const siteConcepts = home.concepts;
