import type { Metadata } from "next";
import { Suspense } from "react";
import { BookCTA } from "@/components/sections/Blocks";
import { WorkGrid, WorkGridView } from "@/components/sections/WorkGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { inCategory, projects } from "@/content/projects";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects in photography, film, motion, web, events, marketing, branding and graphic design.",
};

export default function WorkPage() {
  // Every service, then graphic design. Only offer the ones that have work to show.
  const filters = [...services.map((s) => ({ slug: s.slug as string, label: s.shortName })), { slug: "graphic-design", label: "Graphic design" }].filter(
    (f) => projects.some((p) => inCategory(p, f.slug)),
  );
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={"Bringing brands\nto life"}
        intro="A selection of identities, graphic design, shoots, films, websites and campaigns made by the crentive team."
      />
      <Container className="py-24">
        {/* The filter reads the URL, so it renders after the static grid. */}
        <Suspense fallback={<WorkGridView projects={projects} filters={filters} />}>
          <WorkGrid projects={projects} filters={filters} />
        </Suspense>
      </Container>
      <BookCTA title="Your project next" eyebrow="Have something in mind?" />
    </>
  );
}
