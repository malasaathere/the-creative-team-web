"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { PillLink } from "../ui/PillLink";
import { Logo } from "./Logo";

/**
 * Fixed header: logo, main links, "Book a session". Hides when scrolling down,
 * returns when scrolling up. On phones the menu opens full screen with the
 * links rising one by one.
 */
export function Header({ nav }: { nav: { label: string; href: string }[] }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Bars that stick to the top of a page make room for the header while it shows.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.header = hidden ? "away" : "shown";
    root.style.setProperty("--header", `${document.querySelector("header")?.offsetHeight ?? 80}px`);
  }, [hidden]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 160 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with route change
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[80] -translate-y-20 rounded-full bg-text px-4 py-2 text-sm font-semibold text-bg focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-(--ease-expo)",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled && !open && "bg-bg/85 backdrop-blur-xl",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 transition-[padding] duration-500 sm:px-6 lg:px-10 lg:py-5",
            scrolled && !open && "lg:py-3",
          )}
        >
          <Link href="/" aria-label={`${site.name} home`} className="relative z-10 inline-flex min-h-11 items-center lg:flex-1">
            <Logo height={27} />
          </Link>

          <nav aria-label="Main" className="hidden rounded-full border border-line bg-surface px-2.5 text-[15px] font-medium lg:flex">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn("px-4 py-3 transition-colors hover:text-blue-light", isActive(l.href) && "text-blue-light")}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-10 flex items-center justify-end gap-3 lg:flex-1">
            <span className="hidden min-[400px]:block">
              <PillLink href="/book" arrow>
                Book a session
              </PillLink>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-full border border-line bg-surface lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-5 rounded bg-text transition-transform duration-300",
                    open ? "top-[5px] rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-5 rounded bg-text transition-transform duration-300",
                    open ? "top-[5px] -rotate-45" : "top-2.5",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pt-28 pb-10 transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 size-[520px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,120,255,0.16), transparent 65%)" }}
        />
        <nav aria-label="Mobile" className="relative flex flex-col gap-1">
          {[...nav, { label: "Contact", href: "/contact" }].map((l, i) => (
            <span key={l.href} className="mask-line">
              <Link
                href={l.href}
                tabIndex={open ? 0 : -1}
                className={cn(
                  "block font-display text-[clamp(40px,12vw,64px)] leading-[1.15] font-semibold tracking-[-0.04em] transition-transform duration-700 ease-(--ease-expo)",
                  open ? "translate-y-0" : "translate-y-full",
                  isActive(l.href) && "text-blue-light",
                )}
                style={{ transitionDelay: open ? `${0.1 + i * 0.06}s` : "0s" }}
              >
                {l.label}
              </Link>
            </span>
          ))}
        </nav>
        <div className="relative flex flex-col gap-6">
          <PillLink href="/book" size="lg" className="self-start" tabIndex={open ? 0 : -1}>
            Book a session
          </PillLink>
          <p className="text-sm text-muted">
            {site.contact.email} · {site.contact.phone}
          </p>
        </div>
      </div>
    </>
  );
}
