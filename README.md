# The crentive Team — website

The public site for The crentive Team: services, packages, portfolio, shop preview, about and
contact. Built from the [website plan](https://claude.ai/artifact/YTRxiEkRcbrQvGubhSpwr9) and
[light design](https://claude.ai/artifact/WQ5A54ECxSLeVDPYiLZz3X).

**Stack:** Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4 · GSAP +
ScrollTrigger · Lenis · Zod. Fonts (Plus Jakarta Sans, Inter) are self-hosted.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: only needed to send enquiries
npm run dev                  # http://localhost:3000
```

`npm run build` writes the whole site to `out/` as static files. `npm run lint` checks the code.

## The studio

Open `/studio/` on the site to edit everything without code: contact details, home page, services and prices, work, shop,
team, quotes and page texts. Publishing makes one commit that touches only `src/content/data/` and `public/images/uploads/`,
and the site rebuilds itself.

- Access is GitHub's own: publishing needs a fine-grained key with Contents write on this repository, made by the owner.
  The key is never in this repository. It is stored on the owner's device, encrypted with their password.
- `public/studio/schema.js` lists what can be edited. When you change a file in `public/studio/`, raise its `?v=` number in
  `index.html` and `studio.js`.
- The fields of the JSON files are fixed by `src/content/types.ts`. A new field needs the page, the JSON and the schema.

## Photo albums

Albums are added in the studio with the link of a Google Drive folder that is shared with "Anyone with the link". Visitors'
browsers read the folder live (`src/lib/drive.ts`), so the files stay in Drive and new photos appear without a new build.
Downloads are the original files; several at once are packed into a .zip in the browser (`src/lib/zip.ts`).

This needs a Google API key, saved in the repo as the Actions variable `DRIVE_KEY`. Restrict it to the **Google Drive API** and
to this website's address: it is visible in the site's code by design. Without it, albums open in Google's own small viewer.

## Where things live

| Path | What |
| --- | --- |
| `src/content/data/` | All site content as JSON, written by the studio. Text in `[brackets]` is a placeholder. The `.ts` files beside it load and type it. |
| `src/app/` | Pages: home, `services/[slug]`, `packages`, `work/[slug]`, `shop/[slug]`, `about`, `contact`, `book`, `privacy`, `terms`. |
| `src/lib/inquiry.ts` | Checks and sends the enquiry form (contact, booking request, shop order request). |
| `public/studio/` | The studio: plain HTML, CSS and JavaScript, no build step. |
| `src/components/home/` | Home page sections: hero ring, services staircase, work gallery, website fan, client arch. |
| `src/components/sections/` | Shared sections: service rows, work grid, CTA. |
| `src/components/motion/` | Smooth scroll, scroll reveals, cursor, magnetic button. |
| `src/app/globals.css` | Brand tokens (colours, fonts, radii) and the shared motion utilities. |
| `public/images`, `public/brand` | Photos and logo. See the README in each folder. |

## Brand tokens

`bg #FBFBFC` · `surface #FFFFFF` · `card #E8EAEE` · `text #0A0C10` · `muted #5B6270` ·
`blue #0078FF` (large shapes) · `blue-light #0066DB` (small text and links). Use them as
Tailwind classes (`bg-surface`, `text-muted`…). Put `on-dark` on a dark card or photo overlay
and every token inside it flips.

## Motion

- Scroll reveals: add `data-reveal` (fade + rise) or `data-reveal="clip"` (image wipe) to any
  element. Stagger with `style={vars({ "--i": index })}`.
- The blue cursor dot runs site-wide. Add `data-cursor="View"` to a photo or card to give it a
  labelled circle; links and buttons get the soft ring on their own.
- The hero ring is pure CSS 3D and pauses on hover.
- The footer wordmark is lit from the logo's blue dot; the light follows the mouse.
- Everything falls back to simple, static layout with **Reduce motion** switched on.

## Still to come (from the roadmap)

- Photos in `public/images/placeholders` are AI-generated stand-ins. Replace them before launch.
- Real photos and copy in place of `[placeholders]`; decide prices.
- Phase 5 — booking with live time slots (PostgreSQL + Prisma, no-overlap constraint).
- Phase 6 — shop cart and checkout (order requests, bank transfer / COD / pickup).
- Admin area, auth, preloader and page transitions.

## Deploy (GitHub Pages)

Every push to `main` builds the site and publishes it (`.github/workflows/deploy.yml`). One-time
setup in the repo settings:

1. **Pages > Source:** choose **GitHub Actions**.
2. **Secrets and variables > Actions > Variables:** add `FORM_ENDPOINT` with the address from a form
   service such as Formspree. Without it, the enquiry form tells visitors to email instead.

GitHub Pages has no server, so booking with live slots, checkout and the admin area will need a
different host (or a separate backend).

## Environment

See `.env.example`.
