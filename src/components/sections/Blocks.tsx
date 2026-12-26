import Link from "next/link";
import type { MediaRef, Service, Stat } from "@/content/types";
import { vars } from "@/lib/utils";
import { Counter } from "../motion/Counter";
import { Magnetic } from "../motion/Magnetic";
import { Media } from "../ui/Media";
import { Arrow, PillLink } from "../ui/PillLink";
import { Container } from "../ui/Section";

/* ------------------------------------------------------- B&W photo trio */

export function PhotoTrio({ photos }: { photos: MediaRef[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {photos.map((m, i) => (
        <figure
          key={i}
          className="group relative h-[360px] overflow-hidden rounded-card bg-card lg:h-[440px]"
          data-reveal="clip"
          style={vars({ "--i": i })}
        >
          <div className="absolute inset-0">
            <Media media={m} imgClassName="bw" sizes="(min-width: 640px) 33vw, 100vw" />
          </div>
        </figure>
      ))}
    </div>
  );
}

/* ------------------------------------------------------- Service rows */

/** One ruled row per service: number, name, summary and a photo. */
export function ServiceRows({ services }: { services: Service[] }) {
  return (
    <ul className="border-b border-line">
      {services.map((s) => (
        <li key={s.slug} data-reveal className="border-t border-line">
          <Link
            href={`/services/${s.slug}`}
            className="group grid items-center gap-x-8 gap-y-5 py-7 lg:grid-cols-[60px_minmax(0,1fr)_minmax(0,1fr)_260px]"
          >
            <span className="hidden text-sm font-semibold text-muted lg:block">{s.number}</span>
            <span className="font-display text-[clamp(28px,3vw,42px)] leading-[1.05] font-semibold tracking-[-0.035em] transition-colors group-hover:text-blue-light">
              {s.name}
            </span>
            <span className="max-w-[440px]">
              <span className="block text-base leading-relaxed text-muted">{s.summary}</span>
              <span className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold">
                Explore <Arrow />
              </span>
            </span>
            <span data-cursor="Explore" className="relative block h-48 overflow-hidden rounded-media bg-card lg:h-40">
              <Media
                media={s.offerings[0].media}
                imgClassName="transition-transform duration-700 ease-(--ease-expo) group-hover:scale-105"
                sizes="(min-width: 1024px) 260px, 100vw"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------- Numbers */

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <Container className="relative z-[2] py-10 lg:pb-20">
      <dl className="grid grid-cols-2 gap-x-5 gap-y-10 border-t border-line pt-12 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} data-reveal style={vars({ "--i": i })} className="flex flex-col-reverse">
            <dt className="mt-1.5 text-[15px] text-muted">{s.label}</dt>
            <dd className="font-display text-[clamp(44px,5vw,64px)] leading-none font-semibold tracking-[-0.04em]">
              <Counter value={s.value} placeholder={s.label.startsWith("Years") ? "[0]" : "[00]"} />
              {s.suffix ? <span className="text-blue">{s.suffix}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}

/* ------------------------------------------------------- Book CTA */

export function BookCTA({
  eyebrow,
  title = "Let\u2019s create",
  body = "Tell us what you\u2019re planning. A photo shoot, a launch, a wedding, a website, or all of it.",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-2 sm:px-4">
      <div className="on-dark relative flex min-h-[600px] items-center justify-center overflow-hidden rounded-[28px] bg-black text-center lg:rounded-[36px]">
        <Media media={{ src: "/images/placeholders/motion.jpg", alt: "", position: "50% 48%" }} sizes="100vw" />
        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
        <div className="relative px-6 py-20">
          {eyebrow ? <p className="mb-5 text-[15px] font-semibold">{eyebrow}</p> : null}
          <h2 className="text-[clamp(54px,9vw,132px)] leading-[0.95] font-semibold tracking-[-0.045em]" data-reveal>
            {title}.
          </h2>
          <p className="mx-auto mt-6 max-w-[430px] text-lg leading-relaxed">{body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Magnetic>
              <PillLink href="/book" size="lg">
                Book a session
              </PillLink>
            </Magnetic>
            <PillLink href="/contact" variant="outline" size="lg">
              Send an enquiry
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
