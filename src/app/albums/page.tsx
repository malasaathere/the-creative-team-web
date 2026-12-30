import type { Metadata } from "next";
import Link from "next/link";
import { AlbumCover } from "@/components/albums/AlbumCover";
import { BookCTA } from "@/components/sections/Blocks";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { listedAlbums } from "@/content/albums";
import { pages } from "@/content/pages";
import { vars } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Albums",
  description: pages.albums.intro,
  robots: listedAlbums.length ? undefined : { index: false },
};

export default function AlbumsPage() {
  return (
    <>
      <PageHero {...pages.albums} />
      <Container className="py-20 lg:py-24">
        {listedAlbums.length ? (
          <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {listedAlbums.map((a, i) => (
              <li key={a.slug} className="group" data-reveal style={vars({ "--i": i % 3 })}>
                <Link href={`/albums/${a.slug}`} className="block">
                  <div data-cursor="View" className="relative aspect-4/5 overflow-hidden rounded-card bg-card">
                    <div className="absolute inset-0 transition-transform duration-700 ease-(--ease-expo) group-hover:scale-[1.04]">
                      <AlbumCover album={a} />
                    </div>
                  </div>
                  <h2 className="px-1 pt-4.5 font-sans text-xl font-semibold tracking-normal">{a.title}</h2>
                  {a.date ? <p className="mt-1 px-1 text-sm text-muted">{a.date}</p> : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-soft">Our first albums are on their way.</p>
        )}
      </Container>
      <BookCTA />
    </>
  );
}
