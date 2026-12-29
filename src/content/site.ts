import people from "./data/people.json";
import data from "./data/site.json";
import type { TeamMember, Testimonial } from "./types";

/** Contact details, links and people are edited in the studio (/studio/) and stored in ./data. */
export const site = {
  name: "The crentive Team",
  shortName: "crentive",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "Ideas move further.",
  slogans: {
    hero: "Seen. Heard. Remembered.",
    team: "One team. Every angle.",
  },
  description: data.description,
  logo: "/brand/crentive-logo.svg" as string | null,
  contact: data.contact,
  social: data.social as { label: string; href: string }[],
  footer: data.footer,
  /** Sections the studio can switch off. */
  show: data.show,
  year: "2026",
};

export const mainNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
].filter((l) => l.href !== "/shop" || site.show.shop);

export const testimonials = people.testimonials as Testimonial[];
export const team = people.team as TeamMember[];
