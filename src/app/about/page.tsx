import type { Metadata } from "next";
import { BookCTA, PhotoTrio } from "@/components/sections/Blocks";
import { Media } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow, SectionHeader } from "@/components/ui/Section";
import { pages } from "@/content/pages";
import { site, team } from "@/content/site";
import { vars } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "Designers, photographers, filmmakers and developers working as one studio.",
};

const text = pages.about;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} intro={site.description} media={text.photo} />

      {/* STORY */}
      <Container className="py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20">
          <Eyebrow>Our story</Eyebrow>
          <div className="flex flex-col gap-8">
            <p
              className="font-display text-[clamp(26px,3vw,40px)] leading-[1.2] font-semibold tracking-[-0.02em]"
              data-reveal
            >
              {text.lead}
            </p>
            <div className="grid gap-6 text-[17px] leading-relaxed text-soft md:grid-cols-2">
              {text.story.map((p, i) => (
                <p key={i} data-reveal style={vars({ "--i": i })}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* VALUES */}
      {site.show.values ? (
        <Container className="pb-24">
          <SectionHeader eyebrow="What we stand for" title={text.valuesTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {text.values.map((v, i) => (
              <div
                key={v.title}
                data-reveal
                style={vars({ "--i": i })}
                className="lift relative overflow-hidden rounded-card border border-line bg-surface p-8 sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-32 -right-24 size-80 rounded-full"
                  style={{ background: "radial-gradient(circle, rgba(0,120,255,0.4), transparent 65%)" }}
                />
                <p className="relative mb-12 text-sm font-semibold text-blue-light">0{i + 1}</p>
                <h3 className="relative mb-3 text-[32px] font-bold tracking-[-0.03em]">
                  {v.title}
                  <span className="text-blue">.</span>
                </h3>
                <p className="relative text-[15px] leading-relaxed text-soft">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      ) : null}

      {/* TEAM */}
      {site.show.team && team.length ? (
        <Container className="pt-6 pb-24">
          <SectionHeader eyebrow="The team" title={text.teamTitle} body={text.teamBody} />
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {team.map((m, i) => (
              <figure key={i} className="group" data-reveal style={vars({ "--i": i })}>
                <div className="relative aspect-3/4 overflow-hidden rounded-card bg-card">
                  <Media media={m.photo} imgClassName="bw" sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <figcaption className="px-1 pt-4">
                  <span className="block text-lg font-semibold">{m.name}</span>
                  <span className="text-sm text-muted">{m.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      ) : null}

      {site.show.photos ? (
        <Container className="pb-20">
          <PhotoTrio photos={text.photos} />
        </Container>
      ) : null}

      <BookCTA title={text.ctaTitle} />
    </>
  );
}
