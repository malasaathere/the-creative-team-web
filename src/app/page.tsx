import Image from "next/image";
import { ClientArch } from "@/components/home/ClientArch";
import { Crafts } from "@/components/home/Crafts";
import { HeroRing } from "@/components/home/HeroRing";
import { WebsiteFan } from "@/components/home/WebsiteFan";
import { WorkFlow } from "@/components/home/WorkFlow";
import { BookCTA } from "@/components/sections/Blocks";
import { PillLink } from "@/components/ui/PillLink";
import { Lines } from "@/components/ui/Lines";
import { Container } from "@/components/ui/Section";
import { crafts } from "@/content/home";
import { pages } from "@/content/pages";
import { site, testimonials } from "@/content/site";
import { asset, vars } from "@/lib/utils";

const h2 = "text-[clamp(36px,5vw,68px)] leading-[1.02] font-semibold tracking-[-0.04em]";

const text = pages.home;
const title = text.title.split("\n");

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative mx-auto max-w-[1360px] pt-30 lg:pt-38">
        <div className="relative z-[2] flex flex-col items-center px-4 text-center">
          <h1 className="text-[clamp(54px,7.6vw,108px)] leading-[0.98] font-semibold tracking-[-0.045em]">
            {title.map((line, i) => (
              <span key={i} className="mask-line">
                <span className="rise" style={vars({ "--i": i })}>
                  {line}
                  {i === title.length - 1 ? <span className="dot-drop text-blue">.</span> : null}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="fade-up mt-6 max-w-[580px] text-lg leading-relaxed text-muted"
            style={vars({ "--delay": "0.3s" })}
          >
            {text.intro}
          </p>
          <div className="fade-up mt-7 flex flex-wrap justify-center gap-3" style={vars({ "--delay": "0.4s" })}>
            <PillLink href="/contact" size="lg">
              {text.button}
            </PillLink>
            <PillLink href="/work" size="lg" variant="outline" className="bg-surface">
              {text.button2}
            </PillLink>
          </div>
        </div>
        <HeroNotes />
        <HeroRing />
      </section>

      {/* SERVICES */}
      {site.show.crafts ? (
        <section id="services" className="border-t border-line bg-surface">
          <Container className="py-21 lg:pt-30 lg:pb-32">
            <Crafts />
          </Container>
        </section>
      ) : null}

      {/* WORK */}
      {site.show.work ? (
        <section id="work" className="overflow-hidden py-21 text-center lg:py-30">
          <h2 className={`px-4 ${h2}`}>
            <Lines text={text.work.title} grey inline />
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] px-4 text-[17px] leading-relaxed text-muted">{text.work.body}</p>
          <WorkFlow />
        </section>
      ) : null}

      {/* WEBSITES */}
      {site.show.websites ? (
        <section id="websites" className="overflow-hidden border-y border-line bg-surface">
          <div className="relative mx-auto max-w-[1180px] border-line px-6 pt-21 pb-21 text-center lg:border-x lg:pt-27 lg:pb-22">
            {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((c) => (
              <span key={c} aria-hidden="true" className={`absolute hidden size-[7px] bg-text lg:block ${c}`} />
            ))}
            <h2 className={h2}>
              <Lines text={text.websites.title} />
            </h2>
            <p className="mx-auto mt-5.5 max-w-[470px] text-[17px] leading-relaxed text-muted">{text.websites.body}</p>
            <WebsiteFan />
            <PillLink href="/services/websites" size="lg">
              {text.websites.button}
            </PillLink>
          </div>
        </section>
      ) : null}

      {/* CLIENTS */}
      {site.show.quotes && testimonials.length ? (
        <section id="clients">
          <Container className="py-21 lg:pt-30 lg:pb-32">
            <ClientArch quotes={testimonials} />
          </Container>
        </section>
      ) : null}

      <BookCTA />
    </>
  );
}

/** The two tilted cards, connector lines and turning badge around the portrait (wide screens only). */
function HeroNotes() {
  const card = "absolute rounded-3xl bg-surface p-5.5 shadow-[0_24px_60px_rgb(16_24_40/0.09)]";
  return (
    <div className="pointer-events-none absolute inset-0 hidden xl:block">
      <svg
        aria-hidden="true"
        viewBox="0 0 1360 1130"
        fill="none"
        stroke="#C4CAD4"
        strokeWidth="1.2"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path d="M172 590C160 710 175 800 236 868" />
        <path d="M1200 650C1210 740 1190 815 1130 868" />
      </svg>
      <div className={`${card} top-[388px] left-11 w-[196px] -rotate-6`}>
        <Image src={asset("/brand/crentive-mark.png")} alt="" width={52} height={20} className="mb-5.5 h-5 w-auto" />
        <p className="text-lg leading-tight font-semibold">
          <Lines text={text.note} />
        </p>
        <p className="mt-2 text-sm text-muted">{text.noteText}</p>
      </div>
      <div className={`${card} top-[468px] right-11 w-[206px] rotate-7`}>
        <div className="mb-4.5 flex">
          {crafts
            .filter((c) => c.tile.src && ["photography", "event-management", "branding"].includes(c.slug))
            .map((c) => (
              <Image
                key={c.slug}
                src={asset(c.tile.src!)}
                alt=""
                width={38}
                height={38}
                className="-mr-3 size-9.5 rounded-full border-2 border-white object-cover"
              />
            ))}
        </div>
        <p className="text-lg leading-tight font-semibold">
          <Lines text={text.open} />
        </p>
        <p className="mt-2 text-sm text-muted">
          Next free date:
          <br />
          {site.contact.nextFree}
        </p>
      </div>
      <svg
        role="img"
        aria-label={site.slogans.hero}
        viewBox="0 0 120 120"
        className="absolute top-[180px] right-[74px] size-29"
      >
        <defs>
          <path id="badge-orbit" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
        </defs>
        <g className="badge-turn">
          <text fontSize="13" fontWeight="600" fill="currentColor">
            <textPath href="#badge-orbit" textLength="276">
              SEEN. HEARD. REMEMBERED.
            </textPath>
          </text>
        </g>
        <circle cx="60" cy="60" r="9" fill="#0078FF" />
      </svg>
    </div>
  );
}
