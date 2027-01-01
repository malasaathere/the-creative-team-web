import { pages } from "@/content/pages";
import { PackageCard } from "../ui/Cards";
import { Lines } from "../ui/Lines";
import { Container, Eyebrow } from "../ui/Section";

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

/** Concert packages and single prices, laid out like the service packages below them. */
export function Campaign() {
  const c = pages.campaign;
  const packages = c.packages as CampaignPackage[];
  return (
    <section id="concerts" className="scroll-mt-24">
      <Container className="pt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className="text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-bold tracking-[-0.03em]">
              <Lines text={c.title} inline />
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-normal text-muted">{c.intro}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {packages.map((p, i) => (
            <PackageCard
              key={p.id}
              index={i}
              href={`/book?package=${p.id}`}
              was={p.was}
              badge="Recommended"
              pkg={{
                id: p.id,
                name: p.name,
                priceFrom: p.price,
                blurb: p.blurb,
                features: p.features.map((f) => (f.note ? `${f.title}: ${f.note.charAt(0).toLowerCase()}${f.note.slice(1)}` : f.title)),
                highlighted: p.highlighted,
                cta: p.cta,
              }}
            />
          ))}
        </div>

        <div className="mt-5 grid gap-10 rounded-card border border-line bg-surface p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h3 className="text-[15px] font-semibold">Included in every package</h3>
            <ul className="mt-4 flex flex-col gap-3 text-[15px] text-soft">
              {c.included.map((x) => (
                <li key={x} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-blue-light">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted">
              {c.terms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold">{c.pricesTitle}</h3>
            <p className="mt-1 text-[15px] text-muted">{c.pricesIntro}</p>
            <dl className="mt-4">
              {c.prices.map((p) => (
                <div key={p.name} className="flex items-center justify-between gap-6 border-t border-line py-3">
                  <dt>
                    <span className="block text-[15px] font-semibold">{p.name}</span>
                    {p.note ? <span className="block text-sm text-muted">{p.note}</span> : null}
                  </dt>
                  <dd className="shrink-0 text-[15px] font-semibold whitespace-nowrap">{p.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
