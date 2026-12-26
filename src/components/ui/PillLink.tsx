import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5 disabled:opacity-60";

/** Shared pill styles. Colours come from the tokens, so they flip inside `.on-dark`. */
export function pillClass({ variant = "solid", size = "md" }: { variant?: "solid" | "outline"; size?: "md" | "lg" } = {}) {
  return cn(
    base,
    size === "lg" ? "min-h-13 px-7 text-base" : "min-h-11.5 px-5.5 text-[15px]",
    variant === "solid" ? "bg-text text-bg" : "border border-line-strong text-text hover:bg-text/5",
  );
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: "solid" | "outline";
  size?: "md" | "lg";
  /** Adds the small diagonal arrow after the label. */
  arrow?: boolean;
  className?: string;
};

export function PillLink({ variant, size, arrow, className, children, ...rest }: Props) {
  return (
    <Link {...rest} className={cn(pillClass({ variant, size }), className)}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}
