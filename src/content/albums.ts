import data from "./data/albums.json";
import type { Album } from "./types";

/**
 * Edited in the studio (/studio/) and stored in ./data/albums.json. Import this from server
 * components only: albums that aren't listed should not end up in the browser's code.
 */
export const albums = data as unknown as Album[];
export const listedAlbums = albums.filter((a) => a.listed);

export function getAlbum(slug: string) {
  return albums.find((a) => a.slug === slug);
}
