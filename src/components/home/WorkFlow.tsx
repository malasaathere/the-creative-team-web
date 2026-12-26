"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { crafts } from "@/content/home";
import { cn } from "@/lib/utils";
import { Media } from "../ui/Media";

const n = crafts.length;
const shift = [0, 270, 480, 600, 600];
const scale = [1, 0.82, 0.64, 0.5, 0.4];

/** "Work we love looking at": one card per service, picked with chips, arrows or by clicking a card. */
export function WorkFlow() {
  const router = useRouter();
  const [at, setAt] = useState(0);
  const current = crafts[at];

  return (
    <div>
      <div role="group" aria-label="Show work by service" className="mt-9 flex flex-wrap justify-center gap-2 px-4">
        {crafts.map((c, i) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={cn(
              "min-h-11 rounded-full border px-4.5 text-[15px] font-medium transition-colors",
              i === at ? "border-text bg-text text-bg" : "border-line bg-surface hover:border-text",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="relative -my-2 h-[460px] overflow-hidden lg:mt-10 lg:mb-0 lg:h-[540px]">
        <div className="absolute inset-0 scale-[0.72] lg:scale-100">
          {crafts.map((c, i) => {
            let d = (i - at + n) % n;
            if (d > n / 2) d -= n;
            const a = Math.abs(d);
            return (
              <button
                key={c.slug}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                data-cursor={d === 0 ? "View" : d > 0 ? "Next" : "Back"}
                onClick={() => (d === 0 ? router.push(c.work.href) : setAt(i))}
                className="absolute top-1/2 left-1/2 -mt-[235px] -ml-[185px] h-[470px] w-[370px] overflow-hidden rounded-[26px] shadow-[0_30px_60px_rgb(16_24_40/0.2)] transition-[transform,opacity] duration-700 ease-(--ease-expo)"
                style={{
                  transform: `translateX(${Math.sign(d) * shift[a]}px) scale(${scale[a]})`,
                  zIndex: 10 - a,
                  opacity: a > 2 ? 0 : 1,
                  pointerEvents: a > 2 ? "none" : undefined,
                }}
              >
                <Media media={c.work.media} sizes="370px" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-6">
        <FlowButton label="Previous" onClick={() => setAt((at + n - 1) % n)}>
          ←
        </FlowButton>
        <p aria-live="polite" className="min-w-[210px]">
          <Link href={current.work.href} className="block text-lg font-semibold hover:text-blue-light">
            {current.work.title}
          </Link>
          <span className="mt-1 block text-[15px] text-muted">{current.label}</span>
        </p>
        <FlowButton label="Next" onClick={() => setAt((at + 1) % n)}>
          →
        </FlowButton>
      </div>
    </div>
  );
}

function FlowButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="size-12 shrink-0 rounded-full border border-text text-lg transition-colors hover:bg-text hover:text-bg"
    >
      {children}
    </button>
  );
}
