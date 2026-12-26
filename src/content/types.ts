/**
 * Content types. They mirror the Prisma models in the website plan
 * (Service, Package, Project, Product, Testimonial, Award, ClientLogo)
 * so the static files in this folder can later be replaced by database
 * reads without touching the pages.
 *
 * Any value written in [square brackets] is a placeholder for the studio
 * to fill in. Prices are whole LKR (rupees); `null` shows a placeholder.
 */

export type ServiceSlug =
  | "photography"
  | "videography"
  | "motion-graphics"
  | "websites"
  | "event-management"
  | "digital-marketing"
  | "social-media"
  | "branding";

/** Work-page filters: every service, plus crafts that don't have a service page of their own. */
export type WorkCategory = ServiceSlug | "graphic-design";

export type Tone = "design" | "photo" | "video" | "web" | "social";

/** An image on disk under /public. Leave `src` out to show a branded placeholder. */
export type MediaRef = {
  src?: string;
  alt: string;
  /** Label shown on the placeholder until a real image is added. */
  placeholder?: string;
  position?: string;
};

export type Package = {
  id: string;
  name: string;
  /** Starting price in LKR. `null` renders "[00,000]". */
  priceFrom: number | null;
  blurb: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type Offering = { title: string; body: string; media: MediaRef };
export type Step = { title: string; body: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: ServiceSlug;
  number: string;
  name: string;
  shortName: string;
  /** Tints the placeholder shown until a photo is added. */
  tone: Tone;
  summary: string;
  tags: string[];
  bookLabel: string;
  offeringsHeading: { eyebrow: string; title: string; body: string };
  offerings: Offering[];
  steps: Step[];
  packages: Package[];
  faqs: Faq[];
};

export type Project = {
  slug: string;
  title: string;
  client?: string;
  service: ServiceSlug;
  /** Other work-page filters this project also shows under. */
  alsoIn?: WorkCategory[];
  discipline: string;
  year: string;
  summary: string;
  body: string[];
  cover: MediaRef;
  gallery: MediaRef[];
};

export type Product = {
  slug: string;
  name: string;
  type: "PHYSICAL" | "DIGITAL";
  /** LKR. `null` renders "[0,000]". */
  price: number | null;
  description: string;
  details: string[];
  images: MediaRef[];
};

export type Testimonial = { quote: string; name: string; role: string };
export type Award = { kind: string; title: string; year: string; media: MediaRef };
export type Stat = { value: number | null; suffix?: string; label: string };
export type TeamMember = { name: string; role: string; photo: MediaRef };
