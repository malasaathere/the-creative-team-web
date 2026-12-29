import type { Metadata } from "next";
import { Suspense } from "react";
import { BookCTA } from "@/components/sections/Blocks";
import { WorkGrid, WorkGridView } from "@/components/sections/WorkGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { pages } from "@/content/pages";
import { inCategory, projects } from "@/content/projects";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects in photography, film, motion, web, events, marketing, branding and graphic design.",
};

const text = pages.work;

export default function WorkPage() {
  // Only offer services that have work to show.
  const filters = services
    .filter((s) => projects.some((p) => inCategory(p, s.slug)))
    .map((s) => ({ slug: s.slug, label: s.shortName }));
  return (
    <>
      <PageHero
        eyebrow={text.eyebrow}
        title={text.title}
        intro={text.intro}
      />
      <Container className="py-24">
        {/* The filter reads the URL, so it renders after the static grid. */}
        <Suspense fallback={<WorkGridView projects={projects} filters={filters} />}>
          <WorkGrid projects={projects} filters={filters} />
        </Suspense>
      </Container>
      <BookCTA title={text.ctaTitle} eyebrow={text.ctaEyebrow} />
    </>
  );
}
