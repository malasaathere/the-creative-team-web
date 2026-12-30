"use client";

import { useEffect, useState } from "react";
import type { Album } from "@/content/types";
import { driveReady, firstPhoto, type DriveFile } from "@/lib/drive";
import { Media } from "../ui/Media";
import { DriveImage } from "./DriveImage";

/** The album's own cover, or the first photo in its Drive folder. */
export function AlbumCover({ album }: { album: Album }) {
  const [file, setFile] = useState<DriveFile>();
  const own = !!album.cover.src;
  useEffect(() => {
    if (own || !driveReady) return;
    const stop = new AbortController();
    firstPhoto(album.folder, stop.signal).then(setFile, () => {});
    return () => stop.abort();
  }, [album.folder, own]);
  if (own || !file) return <Media media={own ? album.cover : { alt: "", placeholder: undefined }} sizes="(min-width: 1024px) 33vw, 90vw" />;
  return <DriveImage file={file} width={900} alt="" className="absolute inset-0 h-full w-full object-cover" />;
}
