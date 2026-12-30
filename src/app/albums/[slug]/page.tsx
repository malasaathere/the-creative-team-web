import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlbumView } from "@/components/albums/AlbumView";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { albums, getAlbum } from "@/content/albums";

export function generateStaticParams() {
  // A static export needs at least one page here, even before the first album.
  return albums.length ? albums.map((a) => ({ slug: a.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/albums/[slug]">): Promise<Metadata> {
  const a = getAlbum((await params).slug);
  if (!a) return { robots: { index: false } };
  return { title: a.title, description: a.summary || undefined, robots: a.listed ? undefined : { index: false, follow: false } };
}

export default async function AlbumPage({ params }: PageProps<"/albums/[slug]">) {
  const a = getAlbum((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHero
        eyebrow={a.date || "Album"}
        title={a.title}
        intro={a.summary}
        breadcrumb={a.listed ? [{ label: "Albums", href: "/albums" }, { label: a.title }] : undefined}
      />
      <Container className="pt-6 pb-20">
        <AlbumView title={a.title} folder={a.folder} download={a.download} />
      </Container>
    </>
  );
}
