import { arch } from "@/content/home";
import { pages } from "@/content/pages";
import type { Testimonial } from "@/content/types";
import { cn } from "@/lib/utils";
import { Lines } from "../ui/Lines";
import { Media } from "../ui/Media";

const drop = ["lg:mt-11", "lg:mt-5", "lg:mt-11", "", "", "lg:mt-11", "lg:mt-5", "lg:mt-11"];
const height: Record<number, string> = { 1: "lg:h-64", 2: "lg:h-44", 3: "lg:h-32" };

/** An arch of photos over the heading, with three client quotes underneath. */
export function ClientArch({ quotes }: { quotes: Testimonial[] }) {
  return (
    <div>
      <div className="relative">
        <div className="grid grid-cols-4 gap-2.5 lg:h-[510px] lg:grid-cols-8 lg:items-start lg:gap-4.5">
          {arch.map((col, i) => (
            <div key={i} className={cn("flex h-75 flex-col gap-2.5 lg:h-auto lg:gap-4", drop[i])}>
              {col.map((m, k) => (
                <div key={k} className={cn("relative min-h-0 flex-1 overflow-hidden rounded-media bg-card lg:flex-none", height[col.length])}>
                  <Media media={m} sizes="(min-width: 1024px) 12vw, 25vw" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <h2 className="mt-9 text-center text-[clamp(30px,4.2vw,58px)] leading-[1.04] font-semibold tracking-[-0.04em] lg:absolute lg:top-[342px] lg:left-1/2 lg:mt-0 lg:w-[48%] lg:-translate-x-1/2">
          <Lines text={pages.home.quotes.title} grey />
        </h2>
      </div>
      <div className="mt-14 grid gap-12 md:grid-cols-3">
        {quotes.map((t, i) => (
          <figure key={i} className="border-t border-line pt-6">
            <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="mt-5.5 text-[15px] text-muted">
              <strong className="block font-semibold text-text">{t.name}</strong>
              {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
