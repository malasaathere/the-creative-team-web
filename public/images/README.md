# Images

Every image on the site is referenced from the content files in `src/content/data/`. Until a file
is added, a branded placeholder with a [label] is shown in its place.

To add one: drop the file in this folder (JPG or WebP, around 2000 px on the long side), then
set `src` on the matching entry, for example in `src/content/data/projects.json` (or use the studio, which does both):

    cover: { src: "/images/work/crentive-rebrand.jpg", alt: "crentive 3D logo signage" },

`placeholders/` holds AI-generated stand-ins, not studio work. Replace every one before launch.
`brand/` holds the crentive brand mockups; they are small, so swap in larger exports when you can.

Suggested layout:

    images/
      hero/                         home hero portrait, transparent PNG or WebP (heroPortrait in home.ts)
      about/                        team photos, behind-the-work trio
      work/<project-slug>/          cover + gallery per project
      services/<service-slug>/      the three offering images per service
      shop/<product-slug>/          product photos

next/image converts and resizes them automatically (AVIF/WebP, lazy-loaded).
