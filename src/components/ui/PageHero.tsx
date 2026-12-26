import Link from "next/link";
import type { ReactNode } from "react";
import type { MediaRef } from "@/content/types";
import { cn, vars } from "@/lib/utils";
import { Media } from "./Media";

type Props = {
  eyebrow: string;
  /** Use "\n" for a line break. With more than one line, the last is set in grey. */
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
  media?: MediaRef;
  mediaTone?: string;
};

/** Opens every inner page: big two-tone title on the blueprint grid, statement, CTA and an optional photo. */
export function PageHero({ eyebrow, title, intro, children, breadcrumb, media, mediaTone }: Props) {
  const lines = title.split("\n");
  return (
    <section className="relative border-b border-line">
      <div aria-hidden="true" className="blueprint absolute inset-0" />
      <div
        className={cn(
          "relative mx-auto grid max-w-[1360px] gap-12 px-4 pt-32 pb-16 sm:px-6 lg:px-10 lg:pt-40 lg:pb-20",
          media && "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16",
        )}
      >
        <div className="min-w-0">
          {breadcrumb ? (
            <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2.5 text-sm text-muted">
              {breadcrumb.map((b, i) => (
                <span key={b.label} className="flex items-center gap-2.5">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  {b.href ? (
                    <Link href={b.href} className="hover:text-blue-light">
                      {b.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
          <p className="mb-5 text-sm font-semibold text-blue-light">{eyebrow}</p>
          <h1
            className={cn(
              "leading-[0.98] font-semibold tracking-[-0.045em] text-balance",
              media ? "text-[clamp(44px,5.6vw,88px)]" : "text-[clamp(48px,7.2vw,112px)]",
            )}
          >
            {lines.map((line, i) => (
              <span key={i} className="mask-line">
                <span className={cn("rise", i > 0 && i === lines.length - 1 && "text-[#858C9A]")} style={vars({ "--i": i })}>
                  {line}
                  {i === lines.length - 1 ? <span className="dot-drop text-blue">.</span> : null}
                </span>
              </span>
            ))}
          </h1>
          {intro || children ? (
            <div className="fade-up mt-8 flex max-w-[560px] flex-col gap-6">
              {intro ? <div className="text-lg leading-relaxed text-soft">{intro}</div> : null}
              {children}
            </div>
          ) : null}
        </div>
        {media ? (
          <div className="relative h-[380px] overflow-hidden rounded-card lg:h-[520px]" data-reveal="clip">
            <div className="absolute inset-0">
              <Media media={media} tone={mediaTone} preload sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
