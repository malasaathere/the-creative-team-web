import type { MediaRef, ServiceSlug } from "./types";

/**
 * Pictures and links for the home page. Everything under
 * /images/placeholders is an AI-generated stand-in: replace it with the
 * studio's own photos before launch.
 */
const P = "/images/placeholders";
const B = "/images/brand";

const media = (src: string, alt: string, position?: string): MediaRef => ({ src, alt, position });

export const heroPortrait = media(`${P}/hero-photographer.webp`, "A photographer in a black turtleneck holding a film camera and looking up");

export type Craft = {
  slug: ServiceSlug;
  label: string;
  /** Services section and the hero's orbiting cards. */
  tile: MediaRef;
  /** The card in "Work we love looking at". */
  work: { title: string; href: string; media: MediaRef };
};

export const crafts: Craft[] = [
  {
    slug: "photography",
    label: "Photography",
    tile: media(`${P}/photo.jpg`, "Hands adjusting a camera lens"),
    work: {
      title: "[Project name]",
      href: "/work?service=photography",
      media: media(`${P}/portrait.jpg`, "Portrait of a man in a linen shirt under palm shadows"),
    },
  },
  {
    slug: "videography",
    label: "Videography",
    tile: media(`${P}/video.jpg`, "A videographer filming on a beach", "72% 75%"),
    work: {
      title: "[Project name]",
      href: "/work?service=videography",
      media: media(`${P}/crew.jpg`, "A crew of three lighting a product in a studio"),
    },
  },
  {
    slug: "motion-graphics",
    label: "Motion graphics",
    tile: media(`${P}/motion.jpg`, "A looping ribbon of blue light"),
    work: { title: "[Project name]", href: "/services/motion-graphics", media: media(`${P}/motion.jpg`, "Blue light ribbon") },
  },
  {
    slug: "websites",
    label: "Websites",
    tile: media(`${P}/website.jpg`, "A designer laying out a website on a monitor", "50% 45%"),
    work: {
      title: "[Project name]",
      href: "/work?service=websites",
      media: media(`${P}/stairs.jpg`, "Curved white staircase against a pale sky"),
    },
  },
  {
    slug: "event-management",
    label: "Event management",
    tile: media(`${P}/event.jpg`, "A crowd with raised hands under stage lights", "50% 38%"),
    work: {
      title: "[Project name]",
      href: "/services/event-management",
      media: media(`${P}/wedding.jpg`, "A bride and groom's hands touching"),
    },
  },
  {
    slug: "digital-marketing",
    label: "Digital marketing",
    tile: media(`${P}/marketing.jpg`, "A blank billboard over a rainy street with a tuk-tuk passing", "42% 35%"),
    work: {
      title: "[Project name]",
      href: "/services/digital-marketing",
      media: media(`${P}/marketing.jpg`, "Billboard over a rainy street"),
    },
  },
  {
    slug: "social-media",
    label: "Social media marketing",
    tile: media(`${P}/social.jpg`, "Hands photographing a plate of food with a phone", "50% 45%"),
    work: {
      title: "[Project name]",
      href: "/work?service=social-media",
      media: media(`${P}/social.jpg`, "Phone and plate of food from above"),
    },
  },
  {
    slug: "branding",
    label: "Branding",
    tile: media(`${P}/branding.jpg`, "Blank white and blue stationery with a small box"),
    work: {
      title: "Studio merch",
      href: "/work/studio-merch",
      media: media(`${B}/tote.jpg`, "Black tote bag with the crentive mark"),
    },
  },
  {
    slug: "graphic-design",
    label: "Graphic design",
    tile: media(`${B}/cards.jpg`, "Black crentive business cards"),
    work: {
      title: "Stationery system",
      href: "/work/stationery-system",
      media: media(`${B}/stationery.jpg`, "crentive letterhead and blue envelope"),
    },
  },
];

/** The columns that form the arch above the client quotes. */
export const arch: MediaRef[][] = [
  [media(`${P}/stairs.jpg`, "White staircase"), media(`${B}/cards.jpg`, "Black crentive business cards")],
  [
    media(`${P}/photo.jpg`, "Camera lens", "20% 60%"),
    media(`${P}/wedding.jpg`, "Wedding hands"),
    media(`${B}/signage.jpg`, "crentive logo signage"),
  ],
  [media(`${P}/portrait.jpg`, "Portrait in palm shade")],
  [media(`${P}/crew.jpg`, "Studio crew at work", "62% 50%")],
  [media(`${P}/motion.jpg`, "Blue light ribbon", "40% 50%")],
  [media(`${P}/video.jpg`, "Videographer on a beach", "88% 50%")],
  [
    media(`${P}/social.jpg`, "Food being photographed"),
    media(`${B}/tote.jpg`, "crentive tote bag"),
    media(`${P}/event.jpg`, "Concert crowd", "50% 45%"),
  ],
  [media(`${P}/marketing.jpg`, "Billboard on a rainy street", "50% 75%"), media(`${P}/branding.jpg`, "Blank stationery and box", "75% 40%")],
];

/** Concept sites in the fanned stack (not client work). */
export const siteConcepts = {
  event: media(`${P}/event.jpg`, "", "50% 38%"),
  wedding: media(`${P}/wedding.jpg`, "", "60% 50%"),
  shop: media(`${P}/branding.jpg`, "", "60% 38%"),
  portfolio: media(`${P}/stairs.jpg`, "", "50% 62%"),
};
