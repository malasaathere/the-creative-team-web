"use client";

import { useEffect, useRef } from "react";
import { isFinePointer } from "../motion/gsap";

const VIEW = "-6 -4 1125 209";

/** Outline of the crentive wordmark, without its blue dot. */
const SHAPE =
  "M142.0 82.4A76.3 76.3 0 1 0 142.0 165.6L119.5 151.0A49.5 49.5 0 1 1 119.5 97.0ZM169 198V125A75 75 0 0 1 244 50H265L254.5 76H244A48.7 48.7 0 0 0 195.3 124.7V198ZM415.2 88.2A77 77 0 1 0 397.8 181.8L501.9 91.9A54 54 0 0 1 591 132.5V198H618V132.5A80.5 80.5 0 0 0 484.4 72L380.5 162.2A50.4 50.4 0 1 1 379.8 85.6L345.5 109.5C338.5 113.8 331 115.5 323.2 115.8C322.8 127.5 333 137.7 346 137.6C352 137.5 357.5 134 362.5 130ZM676 8H703.4V49.5H744V75.5H703.4V136A34.8 34.8 0 0 0 738.2 171.2H744V198H738A62 62 0 0 1 676 136ZM767 49.5H794V198H767ZM763 17.3A16.6 16.6 0 1 1 796.2 17.3A16.6 16.6 0 1 1 763 17.3ZM810 49.5H838.6L880.6 171L923.2 49.5H952L899 198H862ZM1112 135H985.4A50.4 50.4 0 0 0 1075.8 153H1106.2A77.5 77.5 0 1 1 1112 124ZM986.2 109.5H1083.2A50.4 50.4 0 0 0 986.2 109.5Z";

/**
 * The footer's giant outlined logo. A blue light rests on the logo's dot and
 * follows the mouse across the letters while it is over the footer.
 */
export function Wordmark({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("footer");
    if (!el || !area || !isFinePointer()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const rest = () => {
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", rest);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <svg viewBox={VIEW} className="block w-full overflow-visible">
        <defs>
          <linearGradient id="word-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D3E5FD" />
            <stop offset="0.6" stopColor="#EAF2FD" />
            <stop offset="1" stopColor="#FBFBFC" />
          </linearGradient>
          <linearGradient id="word-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7FB4F5" />
            <stop offset="1" stopColor="#C6DAF4" />
          </linearGradient>
        </defs>
        <path d={SHAPE} fillRule="evenodd" fill="url(#word-fill)" fillOpacity="0.8" stroke="url(#word-line)" strokeWidth="0.9" />
      </svg>
      <svg viewBox={VIEW} className="word-light absolute inset-0 w-full overflow-visible">
        <path d={SHAPE} fillRule="evenodd" fill="#0078FF" fillOpacity="0.3" stroke="#0078FF" strokeWidth="1.2" />
      </svg>
      <svg viewBox={VIEW} className="absolute inset-0 w-full overflow-visible">
        <circle cx="649" cy="180" r="19.6" fill="#0078FF" />
      </svg>
    </div>
  );
}
