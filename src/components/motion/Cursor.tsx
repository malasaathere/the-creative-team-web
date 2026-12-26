"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { isFinePointer, prefersReducedMotion } from "./gsap";

type Look = { mode: "hidden" | "dot" | "ring" | "label"; label?: string };

const HIDDEN: Look = { mode: "hidden" };
const CLICKABLE = "a, button, summary, select, label, [role=button]";
const TYPING = "input:not([type=radio]):not([type=checkbox]), textarea";

/** What the cursor should look like over an element. */
function lookFor(el: Element | null): Look {
  if (!el || el.closest(TYPING)) return HIDDEN;
  const clickable = el.closest(CLICKABLE);
  const labelled = el.closest("[data-cursor]");
  // A small button inside a labelled area keeps the ring, so its text stays readable.
  if (labelled && (!clickable || clickable === labelled || clickable.contains(labelled))) {
    return { mode: "label", label: labelled.getAttribute("data-cursor") ?? "" };
  }
  return { mode: clickable ? "ring" : "dot" };
}

/**
 * The logo's blue dot follows the mouse across the whole site. It opens into
 * a soft ring over links and buttons, and into a labelled circle over
 * anything marked `data-cursor="View"`. Mouse only: touch screens and
 * reduced motion never see it, and the normal pointer stays visible.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const refresh = useRef<() => void>(() => {});
  const pathname = usePathname();
  const [look, setLook] = useState<Look>(HIDDEN);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;

    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0,
      last = 0,
      inside = false;

    const update = (el: Element | null) => {
      const next = lookFor(el);
      setLook((now) => (now.mode === next.mode && now.label === next.label ? now : next));
    };
    const check = () => {
      if (inside) update(document.elementFromPoint(x, y));
    };
    const loop = (t: number) => {
      const k = 1 - Math.exp(-(t - last) / 65);
      last = t;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!inside) {
        // Appear under the pointer instead of flying in from the corner.
        inside = true;
        cx = x;
        cy = y;
      }
      update(e.target as Element | null);
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    const leave = () => {
      inside = false;
      setLook(HIDDEN);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    refresh.current = check;
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    window.addEventListener("scroll", check, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", check);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // The page under a still mouse changes on navigation.
  useEffect(() => {
    const id = window.setTimeout(() => refresh.current(), 150);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const { mode, label } = look;
  const scale = { hidden: 0, dot: 0.13, ring: 0.5, label: 1 }[mode] * (pressed ? 0.85 : 1);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[70]">
      <div
        className="absolute -top-[46px] -left-[46px] flex size-[92px] items-center justify-center rounded-full text-[15px] font-semibold text-white transition-[transform,background-color] duration-300 ease-(--ease-expo)"
        style={{ transform: `scale(${scale})`, backgroundColor: mode === "ring" ? "rgb(0 120 255 / 0.22)" : "#0078FF" }}
      >
        <span className={cn("transition-opacity duration-150", mode === "label" ? "opacity-100" : "opacity-0")}>{label}</span>
      </div>
    </div>
  );
}
