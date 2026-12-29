import type { Metadata } from "next";
import { BookCTA, ServiceRows } from "@/components/sections/Blocks";
import { PageHero } from "@/components/ui/PageHero";
import { PillLink } from "@/components/ui/PillLink";
import { Container, SectionHeader } from "@/components/ui/Section";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { vars } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Photography, videography, graphic design, motion graphics, websites, events, digital and social media marketing, and branding from one studio.",
};

const text = pages.services;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={text.eyebrow}
        title={text.title}
        intro={text.intro}
      >
        <PillLink href="/book" className="self-start">
          Book a session
        </PillLink>
      </PageHero>

      <Container className="py-24">
        <ServiceRows services={services} />
      </Container>

      <Container className="pb-24">
        <SectionHeader eyebrow="How we work" title={text.stepsTitle} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {text.steps.map((s, i) => (
            <li key={s.title} data-reveal style={vars({ "--i": i })} className="border-t border-line-strong pt-6">
              <p className="mb-3.5 font-display text-[40px] font-bold text-blue">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mb-2 font-sans text-[19px] font-semibold">{s.title}</h3>
              <p className="text-[15px] leading-normal text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>

      <BookCTA />
    </>
  );
}
