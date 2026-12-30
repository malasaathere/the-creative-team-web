import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Cursor } from "@/components/motion/Cursor";
import { Intro, introScript } from "@/components/motion/Intro";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { mainNav } from "@/content/nav";
import { site } from "@/content/site";
import "./globals.css";

// Self-hosted variable fonts (SIL Open Font License), no layout shift.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

// Italic serif, used only inside the wedding-site mockup on the home page.
const newsreader = localFont({
  src: "../fonts/newsreader-latin-wght-italic.woff2",
  variable: "--font-newsreader",
  weight: "200 800",
  style: "italic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_LK",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBFBFC",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        {/* Adds `js` (CSS may hide scroll-reveal content) and starts the intro on a first visit. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body id="top">
        <Intro />
        <Header nav={mainNav} />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        <RevealObserver />
        <Cursor />
      </body>
    </html>
  );
}
