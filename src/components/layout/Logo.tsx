import Image from "next/image";
import { site } from "@/content/site";
import { asset, cn } from "@/lib/utils";

/**
 * The crentive wordmark. Until the real logo file is added (set `site.logo`),
 * this renders a typeset stand-in in the display font with the blue dot.
 */
export function Logo({ className, height = 30 }: { className?: string; height?: number }) {
  if (site.logo) {
    return (
      <Image
        src={asset(site.logo)}
        alt="crentive"
        width={Math.round(height * 5.54)}
        height={height}
        className={cn("w-auto", className)}
        style={{ height }}
        preload
      />
    );
  }
  return (
    <span
      className={cn("font-display leading-none font-extrabold tracking-[-0.05em] text-text", className)}
      style={{ fontSize: height }}
    >
      crentive<span className="text-blue">.</span>
    </span>
  );
}
