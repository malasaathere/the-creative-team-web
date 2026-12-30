import Link from "next/link";
import { pages } from "@/content/pages";
import { cn, formatLKR, vars } from "@/lib/utils";
import { Lines } from "../ui/Lines";
import { Container } from "../ui/Section";

type CampaignPackage = {
  id: string;
  name: string;
  price: number | null;
  was?: number | null;
  blurb: string;
  features: { title: string; note: string }[];
  highlighted?: boolean;
  cta: string;
};

/** The concert packages and single prices, on the navy of the studio's printed price list. */
export function Campaign() {
  const c = pages.campaign;
  const packages = c.packages as CampaignPackage[];
  return (
    <section id="concerts" className="scroll-mt-24">
      <Container className="pt-20">
        <div className="on-dark rounded-[32px] bg-[radial-gradient(90%_60%_at_85%_0%,#1B3E86_0%,transparent_70%),linear-gradient(200deg,#0C1E47,#050B1C_45%,#0D2152)] px-5 py-12 text-white sm:px-10 lg:p-16">
          <div data-reveal>
            <p className="mb-4 text-[15px] font-semibold text-[#7FB2FF]">{c.eyebrow}</p>
            <h2 className="text-[clamp(34px,4.6vw,64px)] leading-[1.02] font-bold tracking-[-0.04em]">
              <Lines text={c.title} />
            </h2>
            <p className="mt-5 max-w-[520px] text-lg text-[#B9C6E4]">{c.intro}</p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {packages.map((p, i) => (
              <div
                key={p.id}
                data-reveal
                style={vars({ "--i": i })}
                className={cn("flex flex-col rounded-3xl border p-6 xl:p-8", p.highlighted ? "border-[#6C9DF5] bg-linear-to-b from-[#2C66D8] to-[#1C44AC]" : "border-white/15 bg-white/5")}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em]">{p.name}</h3>
                  {p.highlighted ? <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1C44AC]">Recommended</span> : null}
                </div>
                <p className={cn("mt-2 text-[15px] leading-normal lg:min-h-12", p.highlighted ? "text-white" : "text-[#B9C6E4]")}>{p.blurb}</p>
                <p className="mt-6 font-display text-[clamp(38px,3.6vw,52px)] leading-none font-bold tracking-[-0.045em]">
                  {p.price === null ? (
                    <span className="text-[28px] tracking-[-0.02em]">Ask for a quote</span>
                  ) : (
                    <>
                      <span className="font-sans text-base font-medium tracking-normal">LKR </span>
                      {formatLKR(p.price)}
                    </>
                  )}
                </p>
                {p.price !== null && p.was && p.was > p.price ? (
                  <p className="mt-3 flex justify-between gap-3 text-[15px]">
                    <s className={p.highlighted ? "text-white" : "text-[#B9C6E4]"}>
                      <span className="sr-only">Usual price </span>LKR {formatLKR(p.was)}
                    </s>
                    <strong className="font-semibold">Save {formatLKR(p.was - p.price)}</strong>
                  </p>
                ) : null}
                <ul className="mt-6 mb-8 flex grow flex-col gap-4 border-t border-white/20 pt-6">
                  {p.features.map((f) => (
                    <li key={f.title} className="flex gap-3">
                      <span aria-hidden="true" className={cn("mt-0.5 flex size-5.5 shrink-0 items-center justify-center rounded-full text-xs font-bold", p.highlighted ? "bg-white text-[#1C44AC]" : "bg-[#2C66D8] text-white")}>
                        ✓
                      </span>
                      <span>
                        <span className="block font-semibold">{f.title}</span>
                        {f.note ? <span className={cn("block text-sm", p.highlighted ? "text-white" : "text-[#B9C6E4]")}>{f.note}</span> : null}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/book?package=${p.id}`}
                  className={cn("flex min-h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold transition-colors", p.highlighted ? "bg-white text-[#0A0C10] hover:bg-[#DCE8FF]" : "border border-white/40 hover:bg-white hover:text-[#0A0C10]")}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-semibold">Included in every package</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {c.included.map((x) => (
              <li key={x} className="flex gap-3 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-[15px]">
                <span aria-hidden="true" className="text-[#7FB2FF]">✓</span>
                {x}
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <h3 className="text-[clamp(28px,3vw,42px)] leading-tight font-bold tracking-[-0.03em]">{c.pricesTitle}</h3>
              <p className="mt-3 text-[#B9C6E4]">{c.pricesIntro}</p>
              <ul className="mt-8 flex flex-col gap-3 text-[15px] text-[#B9C6E4]">
                {c.terms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <dl className="overflow-hidden rounded-3xl border border-white/15 bg-white/5">
              {c.prices.map((p) => (
                <div key={p.name} className="flex items-center justify-between gap-6 border-t border-white/10 px-5 py-4 first:border-t-0 sm:px-7">
                  <dt>
                    <span className="block font-semibold">{p.name}</span>
                    {p.note ? <span className="block text-sm text-[#B9C6E4]">{p.note}</span> : null}
                  </dt>
                  <dd className="shrink-0 font-semibold whitespace-nowrap">{p.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
