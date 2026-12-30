import type { Metadata } from "next";
import Link from "next/link";
import { BookCTA } from "@/components/sections/Blocks";
import { Campaign } from "@/components/sections/Campaign";
import { PackageCard } from "@/components/ui/Cards";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow } from "@/components/ui/Section";
import { pages } from "@/content/pages";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Packages",
  description: "Three packages for each of our nine services, plus concert campaign packages, with prices in LKR.",
};

const text = pages.packages;

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow={text.eyebrow}
        title={text.title}
        intro={text.intro}
      >
        <nav aria-label="Jump to service" className="flex flex-wrap gap-2">
          <a href="#concerts" className="rounded-full border border-line-strong px-3.5 py-2 text-[13px] transition-colors hover:bg-text/5">
            Concerts
          </a>
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-line-strong px-3.5 py-2 text-[13px] transition-colors hover:bg-text/5"
            >
              {s.shortName}
            </a>
          ))}
        </nav>
      </PageHero>

      <Campaign />

      {services.map((s) => (
        <section key={s.slug} id={s.slug} className="scroll-mt-24">
          <Container className="pt-24">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6" data-reveal>
              <div>
                <Eyebrow>
                  Service {s.number}
                </Eyebrow>
                <h2 className="text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-bold tracking-[-0.03em]">{s.name}</h2>
              </div>
              <Link href={`/services/${s.slug}`} className="text-[15px] font-semibold hover:text-blue-light">
                About this service <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {s.packages.map((p, i) => (
                <PackageCard key={p.id} pkg={p} index={i} href={`/book?package=${p.id}`} />
              ))}
            </div>
          </Container>
        </section>
      ))}

      <div className="pt-12">
        <Faq items={text.faqs} />
      </div>
      <BookCTA title={text.ctaTitle} eyebrow={text.ctaEyebrow} />
    </>
  );
}
