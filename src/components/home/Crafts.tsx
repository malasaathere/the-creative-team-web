"use client";

import Link from "next/link";
import { useState } from "react";
import { crafts, type Craft } from "@/content/home";
import type { ServiceSlug } from "@/content/types";
import { cn, vars } from "@/lib/utils";
import { Media } from "../ui/Media";

const bySlug = Object.fromEntries(crafts.map((c) => [c.slug, c])) as Record<ServiceSlug, Craft>;

/** Desktop staircase: [service, tile height]. On phones the tiles become an even two-column grid. */
const columns: [ServiceSlug, number][][] = [
  [["photography", 270], ["graphic-design", 170]],
  [["videography", 270], ["social-media", 210]],
  [["motion-graphics", 380], ["websites", 240]],
  [["event-management", 416]],
  [["digital-marketing", 400], ["branding", 444]],
];

/** Service list beside climbing photos. Pointing at a service fades every other photo. */
export function Crafts() {
  const [over, setOver] = useState<ServiceSlug | null>(null);

  const tile = ([slug, h]: [ServiceSlug, number]) => (
    <Link
      key={slug}
      href={`/services/${slug}`}
      tabIndex={-1}
      aria-hidden="true"
      data-cursor="Explore"
      style={vars({ "--h": `${h}px` })}
      className={cn(
        "relative block h-55 overflow-hidden rounded-[22px] bg-card transition-opacity duration-300 lg:h-(--h)",
        // Nine tiles in two columns on phones: the last one fills its row.
        slug === "branding" && "max-lg:col-span-2",
        over && over !== slug && "opacity-20",
      )}
    >
      <Media media={bySlug[slug].tile} sizes="(min-width: 1024px) 20vw, 50vw" />
    </Link>
  );

  return (
    <div className="relative">
      <div className="mb-7 lg:absolute lg:top-0 lg:left-0 lg:z-10 lg:mb-0 lg:w-[38%]">
        <h2 className="text-[clamp(36px,5vw,68px)] leading-[1.02] font-semibold tracking-[-0.04em]">
          Nine crafts.
          <br />
          <span className="text-[#858C9A]">One team.</span>
        </h2>
        <p className="mt-5 max-w-[400px] text-[17px] leading-relaxed text-muted">
          Book one, or hand us the whole thing. The people who shoot it sit next to the people who design, build and
          post it.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:h-[860px] lg:grid-cols-5 lg:items-end lg:gap-4">
        {columns.map((col, i) => (
          <div key={i} className={cn("contents lg:flex lg:flex-col lg:gap-4", i === 3 && "lg:h-full lg:justify-between")}>
            {i === 3 ? (
              <ul className="order-first col-span-2 mb-5 lg:order-none lg:mb-0 lg:pl-1.5" onPointerLeave={() => setOver(null)}>
                {crafts.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/services/${c.slug}`}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setOver(c.slug)}
                      onFocus={() => setOver(c.slug)}
                      onBlur={() => setOver(null)}
                      className="flex min-h-11 items-center gap-3 text-[17px] font-medium transition-colors hover:text-blue-light lg:text-base xl:text-[17px]"
                    >
                      <span aria-hidden="true">↗</span>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
            {col.map(tile)}
          </div>
        ))}
      </div>
    </div>
  );
}
