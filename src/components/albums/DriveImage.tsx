"use client";

import { useState } from "react";
import { backupUrl, photoUrl, type DriveFile } from "@/lib/drive";

/** A photo served by Google Drive at the size it is shown. */
export function DriveImage({ file, width, alt, className, eager }: { file: DriveFile; width: number; alt: string; className?: string; eager?: boolean }) {
  const [tries, setTries] = useState(0);
  // Drive has no picture yet for files it has only just received.
  if (tries > 1) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Drive resizes these itself
    <img
      src={tries ? backupUrl(file, width) : photoUrl(file, width)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setTries(file.thumbnailLink ? tries + 1 : 2)}
      className={className}
    />
  );
}
