import type React from "react";
import clsx, { type ClassValue } from "clsx";
import type { Tone } from "@/content/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** "LKR 45,000" — or a bracketed placeholder while the studio decides prices. */
export function formatLKR(value: number | null, placeholder = "[00,000]") {
  if (value === null) return placeholder;
  return new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 }).format(value);
}

export const toneHex: Record<Tone, string> = {
  design: "#0078FF",
  photo: "#2B93FF",
  video: "#4A6FE8",
  web: "#0047B3",
  social: "#00C2FF",
};

/** Inline CSS custom properties, typed for React's style prop. */
export function vars(v: Record<`--${string}`, string | number>) {
  return v as React.CSSProperties;
}

/** Path to a file in /public, including the site's sub-folder on GitHub Pages. */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
