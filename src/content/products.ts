import data from "./data/products.json";
import type { Product } from "./types";

/** Edited in the studio (/studio/). The words, prices and pictures live in ./data/products.json. */
export const products = data as unknown as Product[];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
