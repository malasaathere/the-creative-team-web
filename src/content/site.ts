import type { Award, MediaRef, Stat, TeamMember, Testimonial } from "./types";

export const site = {
  name: "The crentive Team",
  shortName: "crentive",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "Ideas move further.",
  slogans: {
    hero: "Seen. Heard. Remembered.",
    team: "One team. Every angle.",
  },
  description:
    "We turn ideas into visual identities, meaningful content and digital experiences built to move brands forward.",
  logo: "/brand/crentive-logo.svg" as string | null,
  contact: {
    email: "thecreativeteam04@gmail.com",
    phone: "[+94 76 948 1243]",
    location: "Sri Lanka",
    /** Shown on the home page hero card. */
    nextFree: "[date]",
    hours: "[Mon–Fri, 9:00–18:00]",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/thecreativeteam04" },
    //{ label: "TikTok", href: "#" },
    { label: "Facebook", href: "https://www.facebook.com/share/1AH5164J9c/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thecreativeteam04/" },
  ],
  year: "2026",
};

export const mainNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
] as const;

export const behindTheWork: MediaRef[] = [
  { src: "/images/brand/mountain.jpg", alt: "Climbers below a moonlit mountain peak", position: "62% 50%" },
  { src: "/images/brand/signage.jpg", alt: "crentive logo as 3D signage on a concrete wall" },
  { src: "/images/brand/cards.jpg", alt: "Black crentive business cards" },
];

export const stats: Stat[] = [
  { value: null, suffix: "+", label: "Projects delivered" },
  { value: null, suffix: "+", label: "Brands we work with" },
  { value: 9, label: "Crafts under one roof" },
  { value: null, label: "Years creating together" },
];

export const awards: Award[] = [
  {
    kind: "Studio",
    title: "A new chapter: The crentive Team",
    year: "2026",
    media: { alt: "The crentive mark on a blue gradient", placeholder: "crentive mark" },
  },
  { kind: "Award", title: "[Award or feature name]", year: "[Year]", media: { alt: "", placeholder: "Award" } },
  { kind: "Feature", title: "[Press or exhibition]", year: "[Year]", media: { alt: "", placeholder: "Feature" } },
  { kind: "Milestone", title: "[Milestone]", year: "[Year]", media: { alt: "", placeholder: "Milestone" } },
];

export const testimonials: Testimonial[] = [
  {
    quote: "[A real quote from a photography or film client, one or two sentences.]",
    name: "[Client name]",
    role: "[Role, company]",
  },
  { quote: "[A real quote from an event client, one or two sentences.]", name: "[Client name]", role: "[Role, company]" },
  {
    quote: "[A real quote from a branding or website client, one or two sentences.]",
    name: "[Client name]",
    role: "[Role, company]",
  },
];

export const team: TeamMember[] = [
  { name: "[Name]", role: "Creative Director", photo: { alt: "", placeholder: "Team photo" } },
  { name: "[Name]", role: "Lead Designer", photo: { alt: "", placeholder: "Team photo" } },
  { name: "[Name]", role: "Photographer & Filmmaker", photo: { alt: "", placeholder: "Team photo" } },
  { name: "[Name]", role: "Web Developer", photo: { alt: "", placeholder: "Team photo" } },
];

export const values = [
  {
    title: "Seen",
    body: "Work that stops the scroll. Every frame, page and post is made to be noticed first.",
  },
  {
    title: "Heard",
    body: "A voice that sounds like you. We listen before we design, so the message stays yours.",
  },
  {
    title: "Remembered",
    body: "Consistency that sticks. One team keeps your brand the same everywhere it shows up.",
  },
];
