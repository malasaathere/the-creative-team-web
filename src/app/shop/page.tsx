import type { Metadata } from "next";
import { BookCTA } from "@/components/sections/Blocks";
import { ProductCard } from "@/components/ui/Cards";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Eyebrow } from "@/components/ui/Section";
import { pages } from "@/content/pages";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Prints, templates and studio goods from the crentive team.",
};

const text = pages.shop;

export default function ShopPage() {
  const physical = products.filter((p) => p.type === "PHYSICAL");
  const digital = products.filter((p) => p.type === "DIGITAL");
  return (
    <>
      <PageHero eyebrow={text.eyebrow} title={text.title} intro={text.intro} />

      {[
        { label: "Physical goods", items: physical },
        { label: "Digital downloads", items: digital },
      ]
        .filter((g) => g.items.length)
        .map((g) => (
          <Container key={g.label} className="pt-24">
            <Eyebrow>{g.label}</Eyebrow>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {g.items.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </Container>
        ))}

      <Container className="py-24">
        <div className="grid gap-5 rounded-card border border-line bg-surface p-8 sm:p-10 md:grid-cols-3" data-reveal>
          {text.steps.map((h, i) => (
            <div key={h.title}>
              <p className="mb-2 font-display text-[32px] font-bold text-blue">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mb-1.5 font-sans text-lg font-semibold">{h.title}</h2>
              <p className="text-[15px] leading-normal text-muted">{h.body}</p>
            </div>
          ))}
        </div>
      </Container>

      <BookCTA />
    </>
  );
}
