import Link from "next/link";
import type { Package, Product, Project, Service } from "@/content/types";
import { getService } from "@/content/services";
import { cn, formatLKR, toneHex, vars } from "@/lib/utils";
import { Media } from "./Media";
import { pillClass } from "./PillLink";

/* ---------------------------------------------------------------- Package */

export function PackageCard({ pkg, href, index = 0 }: { pkg: Package; href: string; index?: number }) {
  const hi = pkg.highlighted;
  return (
    <div
      data-reveal
      style={vars({ "--i": index })}
      className={cn("lift flex flex-col gap-5 rounded-card p-8", hi ? "on-dark bg-bg" : "border border-line bg-surface")}
    >
      <div className="flex items-center justify-between gap-3">
        <p className={cn("text-[15px]", pkg.priceFrom === null ? "text-muted" : "font-semibold")}>{pkg.priceFrom === null ? "Price on request" : pkg.name}</p>
        {hi ? <span className="rounded-full bg-[#0066DB] px-3 py-1.5 text-xs font-semibold text-white">Most popular</span> : null}
      </div>
      <p className="font-display text-[40px] leading-none font-semibold tracking-[-0.03em]">
        {pkg.priceFrom === null ? (
          pkg.name
        ) : (
          <>
            <span className="font-sans text-[15px] font-medium tracking-normal text-muted">LKR </span>
            {formatLKR(pkg.priceFrom)}
          </>
        )}
      </p>
      <p className="text-[15px] leading-normal text-muted">{pkg.blurb}</p>
      <ul className="flex flex-grow flex-col gap-3 border-t border-line pt-5 text-[15px] text-soft">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span aria-hidden="true" className="text-blue-light">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>
      <Link href={href} className={pillClass({ variant: hi ? "solid" : "outline" })}>
        {pkg.cta}
      </Link>
    </div>
  );
}

/** For a service without fixed packages: what it covers, and a way to ask for a quote. */
export function QuoteCard({ service: s, index = 0 }: { service: Service; index?: number }) {
  return (
    <div id={s.slug} data-reveal style={vars({ "--i": index })} className="lift flex scroll-mt-28 flex-col gap-5 rounded-card border border-line bg-surface p-8">
      <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">{s.name}</h3>
      <p className="text-[15px] leading-normal text-muted">{s.summary}</p>
      <ul className="flex grow flex-col gap-3 border-t border-line pt-5 text-[15px] text-soft">
        {s.offerings.map((o) => (
          <li key={o.title} className="flex gap-2.5">
            <span aria-hidden="true" className="text-blue-light">
              ✓
            </span>
            {o.title}
          </li>
        ))}
      </ul>
      <Link href={`/contact?service=${s.slug}`} className={pillClass({ variant: "outline" })}>
        Contact us for a quote
      </Link>
      <Link href={`/services/${s.slug}`} className="text-center text-[15px] font-semibold hover:text-blue-light">
        About {s.shortName.toLowerCase()} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

/* ---------------------------------------------------------------- Project */

export function ProjectCard({
  project,
  className,
  mediaClassName = "h-[400px]",
  sizes = "(min-width: 1024px) 33vw, 90vw",
  index = 0,
}: {
  project: Project;
  className?: string;
  mediaClassName?: string;
  sizes?: string;
  index?: number;
}) {
  const service = getService(project.service);
  const tone = service ? toneHex[service.tone] : "#0078FF";
  return (
    <article className={cn("group", className)} data-reveal style={vars({ "--i": index })}>
      <Link href={`/work/${project.slug}`} className="block">
        <div data-cursor="View" className={cn("relative overflow-hidden rounded-card bg-card", mediaClassName)}>
          <div className="absolute inset-0 transition-transform duration-700 ease-(--ease-expo) group-hover:scale-[1.04]">
            <Media media={project.cover} tone={tone} sizes={sizes} />
          </div>
        </div>
        <div className="flex items-start justify-between gap-4 px-1 pt-4.5">
          <div>
            <h3 className="font-sans text-xl font-semibold">{project.title}</h3>
            <p className="mt-1 text-sm text-muted">{project.discipline}</p>
          </div>
          <span className="text-[13px] text-muted">{project.year}</span>
        </div>
      </Link>
    </article>
  );
}

/* ---------------------------------------------------------------- Product */

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article className="group" data-reveal style={vars({ "--i": index })}>
      <Link href={`/shop/${product.slug}`} className="block">
        <div data-cursor="View" className="relative aspect-4/5 overflow-hidden rounded-media bg-card">
          <div className="absolute inset-0 transition-transform duration-700 ease-(--ease-expo) group-hover:scale-[1.04]">
            <Media media={product.images[0]} sizes="(min-width: 1024px) 25vw, 70vw" />
          </div>
          <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-semibold">
            {product.type === "DIGITAL" ? "Digital" : "Physical"}
          </span>
        </div>
        <div className="flex flex-col justify-between gap-x-3 gap-y-0.5 px-1 pt-3.5 text-[15px] sm:flex-row">
          <span className="font-semibold">{product.name}</span>
          <span className="shrink-0 text-muted">LKR {formatLKR(product.price, "[0,000]")}</span>
        </div>
      </Link>
    </article>
  );
}
