import Link from "next/link";
import { listedAlbums } from "@/content/albums";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Lines } from "../ui/Lines";
import { Wordmark } from "./Wordmark";

const studio = [
  { label: "Work", href: "/work" },
  ...(listedAlbums.length ? [{ label: "Albums", href: "/albums" }] : []),
  { label: "Packages", href: "/packages" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
].filter((l) => l.href !== "/shop" || site.show.shop);

const icons: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="M16.6 7.4h.01" />
    </>
  ),
  TikTok: <path d="M13.5 4v11.2a3.6 3.6 0 1 1-3.6-3.6M13.5 4c.3 2.8 2.2 4.6 5 4.8" />,
  Facebook: <path d="M14.5 8.2H17V4.5h-2.6c-2.4 0-3.9 1.6-3.9 4V11H8v3.6h2.5v6h3.7v-6H17l.5-3.6h-3.3V9.2c0-.6.1-1 .3-1Z" />,
  LinkedIn: (
    <>
      <path d="M5.5 10v9M10.5 19v-9M10.5 14c0-2.4 1.5-4 3.8-4s3.7 1.5 3.7 4v5" />
      <path d="M5.5 6h.01" />
    </>
  ),
  YouTube: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="4" />
      <path d="M10.5 9.5v5l4-2.5Z" />
    </>
  ),
  WhatsApp: <path d="M4 20l1.2-4A8 8 0 1 1 8.3 19ZM9 9c0 3.3 2.7 6 6 6l1-1.8-2-1-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-1-2Z" />,
};

const round =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface/80 transition-transform duration-300 hover:-translate-y-0.5";

/**
 * Footer over the giant outlined wordmark. On desktop the services row is
 * placed so the letters hang from its lower line at any window width.
 */
export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line pb-[26vw] lg:pb-0">
      <div aria-hidden="true" className="blueprint absolute inset-0" />
      <Wordmark className="absolute inset-x-0 bottom-5.5" />
      <div className="relative mx-auto max-w-[1360px] px-4 pt-21 pb-7.5 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <p className="font-display text-[clamp(32px,3.4vw,46px)] leading-[1.05] font-semibold tracking-[-0.035em]">
              <Lines text={site.footer.title} grey />
            </p>
            <p className="mt-4.5 max-w-[340px] text-base leading-relaxed text-muted">
              {site.footer.text}
            </p>
          </div>
          <nav aria-label="Studio" className="grid grid-cols-2 gap-x-10 font-medium">
            {studio.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-blue-light">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col text-lg font-medium lg:items-end">
            <a href={`mailto:${site.contact.email}`} className="inline-flex min-h-11 items-center hover:text-blue-light">
              {site.contact.email}
            </a>
            <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center hover:text-blue-light">
              {site.contact.phone}
            </a>
            <div className="mt-3.5 flex gap-3">
              {site.social
                .filter((s) => icons[s.label])
                .map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} className={round} rel="noopener noreferrer">
                    <Icon>{icons[s.label]}</Icon>
                  </a>
                ))}
            </div>
          </div>
        </div>

        <nav
          aria-label="Services"
          className="mt-12 grid grid-cols-2 gap-x-5 border-y border-line-strong py-2 text-[15px] font-medium lg:mt-10 lg:flex lg:justify-between lg:gap-x-3 lg:py-0 lg:text-[13px] xl:text-[15px]"
        >
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="inline-flex min-h-13 items-center hover:text-blue-light">
              {s.shortName}
            </Link>
          ))}
        </nav>

        <div className="mt-5 flex items-center justify-between gap-5 text-sm text-soft lg:mt-[calc(13.84vw-56px)]">
          <p>
            © {site.year} {site.name}
            <span className="mt-1 flex gap-4 lg:mt-0 lg:ml-4 lg:inline-flex">
              <Link href="/privacy" className="hover:text-blue-light">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-blue-light">
                Terms
              </Link>
            </span>
          </p>
          <p className="flex items-center gap-4.5">
            <span className="hidden sm:inline">{site.slogans.hero}</span>
            <a href="#top" aria-label="Back to top" className={round}>
              <Icon>
                <path d="M12 19V5M6 11l6-6 6 6" />
              </Icon>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
