import { listedAlbums } from "./albums";
import { site } from "./site";

/** Albums and Shop appear only when there is something to show. */
export const mainNav = [
  { label: "Work", href: "/work" },
  ...(listedAlbums.length ? [{ label: "Albums", href: "/albums" }] : []),
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  ...(site.show.shop ? [{ label: "Shop", href: "/shop" }] : []),
  { label: "About", href: "/about" },
];
