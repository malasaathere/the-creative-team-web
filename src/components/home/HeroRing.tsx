import Image from "next/image";
import Link from "next/link";
import { crafts, heroPortrait } from "@/content/home";
import { asset, vars } from "@/lib/utils";

/**
 * The photographer with the eight services orbiting her as glass cards.
 * Pure CSS 3D (see "Home page" in globals.css): pauses on hover, and stands
 * still when the visitor asks for reduced motion.
 */
export function HeroRing() {
  return (
    <div className="stage">
      <div className="scene">
        <Image
          src={asset(heroPortrait.src!)}
          alt={heroPortrait.alt}
          width={560}
          height={700}
          preload
          className="absolute -top-8.5 left-1/2 -ml-[262px] h-[700px] w-[560px] max-w-none"
        />
        {/* Decorative duplicate of the services list below, so it stays out of the tab order. */}
        <ul className="ring" aria-hidden="true">
          {crafts.map((c, i) => (
            <li key={c.slug} className="ring-card" style={vars({ "--i": i })}>
              <Link
                href={`/services/${c.slug}`}
                tabIndex={-1}
                data-cursor="Explore"
                className="ring-face flex items-center gap-3 border border-white bg-surface/93 p-2.5 text-[15px] leading-tight font-semibold shadow-[0_18px_40px_rgb(16_24_40/0.14)]"
              >
                <Image
                  src={asset(c.tile.src!)}
                  alt=""
                  width={70}
                  height={94}
                  className="h-[94px] w-[70px] shrink-0 rounded-[11px] object-cover"
                  style={{ objectPosition: c.tile.position }}
                />
                <span className="min-w-0 hyphens-auto">{c.slug === "social-media" ? "Social media" : c.label}</span>
              </Link>
              <span aria-hidden="true" className="ring-face ring-face-back pointer-events-none">
                <Image src={asset(c.tile.src!)} alt="" fill sizes="200px" className="object-cover brightness-110" style={{ objectPosition: c.tile.position }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
