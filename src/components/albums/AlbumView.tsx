"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { directUrl, driveReady, fetchFile, folderId, loadAlbum, save, type DriveFile, type DriveGroup } from "@/lib/drive";
import { cn, vars } from "@/lib/utils";
import { zip } from "@/lib/zip";
import { pillClass } from "../ui/PillLink";
import { DriveImage } from "./DriveImage";

const MB = 1_000_000;
const sizeOf = (list: DriveFile[]) => list.reduce((a, f) => a + f.size, 0);
const sayMB = (n: number) => (n >= 1000 * MB ? `${(n / (1000 * MB)).toFixed(1)} GB` : `${Math.max(1, Math.round(n / MB))} MB`);
const safe = (s: string) => s.replace(/[\\/:*?"<>|]+/g, " ").trim() || "album";
/** A zip is put together in memory, so big albums arrive in parts; phones get smaller ones. */
const partSize = () => (matchMedia("(pointer: coarse)").matches ? 150 * MB : 400 * MB);
const count = (list: DriveFile[]) => {
  const v = list.filter((f) => f.video).length;
  const p = list.length - v;
  return [p && `${p} photo${p === 1 ? "" : "s"}`, v && `${v} video${v === 1 ? "" : "s"}`].filter(Boolean).join(", ");
};

type Job = { label: string; done: number; total: number };

/** The photos of one album, read from Google Drive, with full-size viewing and downloads. */
export function AlbumView({ title, folder, download }: { title: string; folder: string; download: boolean }) {
  const [groups, setGroups] = useState<DriveGroup[]>();
  const [failed, setFailed] = useState(false);
  const [picking, setPicking] = useState(false);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [note, setNote] = useState("");
  const stop = useRef<AbortController | null>(null);
  const driveLink = `https://drive.google.com/drive/folders/${folderId(folder)}`;

  useEffect(() => {
    if (!driveReady) return;
    const c = new AbortController();
    loadAlbum(folder, c.signal).then(setGroups, () => !c.signal.aborted && setFailed(true));
    return () => c.abort();
  }, [folder]);

  const all = useMemo(() => groups?.flatMap((g) => g.files) ?? [], [groups]);

  useEffect(() => {
    if (!job) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", ask);
    return () => removeEventListener("beforeunload", ask);
  }, [job]);
  useEffect(() => () => stop.current?.abort(), []);

  const one = useCallback(
    async (f: DriveFile) => {
      if (stop.current) return;
      setNote("");
      if (f.size > partSize()) return void window.open(directUrl(f), "_blank", "noopener");
      const c = (stop.current = new AbortController());
      let done = 0;
      setJob({ label: f.name, done, total: f.size });
      try {
        save(await fetchFile(f, (n) => setJob({ label: f.name, done: (done += n), total: f.size }), c.signal), f.name);
      } catch {
        // Google sometimes turns away downloads made by a page; its own download link still works.
        if (!c.signal.aborted) window.location.assign(directUrl(f));
      }
      stop.current = null;
      setJob(null);
    },
    [],
  );

  async function many(list: DriveFile[], name: string) {
    if (stop.current) return;
    if (list.length === 1) return one(list[0]);
    setNote("");
    const limit = partSize();
    const big = list.filter((f) => f.size > limit);
    const parts: DriveFile[][] = [[]];
    for (const f of list.filter((x) => x.size <= limit)) {
      if (parts.at(-1)!.length && sizeOf(parts.at(-1)!) + f.size > limit) parts.push([]);
      parts.at(-1)!.push(f);
    }
    const c = (stop.current = new AbortController());
    const total = sizeOf(parts.flat());
    let done = 0;
    const missed: string[] = [];
    try {
      for (const [i, part] of parts.entries()) {
        if (!part.length) continue;
        const label = parts.length > 1 ? `Part ${i + 1} of ${parts.length}` : "Getting your photos ready";
        const got: ({ name: string; blob: Blob } | null)[] = Array(part.length).fill(null);
        setJob({ label, done, total });
        let next = 0;
        const worker = async () => {
          while (next < part.length) {
            const k = next++;
            let mine = 0;
            try {
              got[k] = { name: part[k].name, blob: await fetchFile(part[k], (n) => { mine += n; done += n; setJob({ label, done, total }); }, c.signal) };
            } catch (e) {
              if (c.signal.aborted) throw e;
              done += part[k].size - mine;
              missed.push(part[k].name);
            }
          }
        };
        await Promise.all([worker(), worker(), worker()]);
        const ok = got.filter((x) => x !== null);
        if (ok.length) save(await zip(ok), `${safe(name)}${parts.length > 1 ? ` (${i + 1} of ${parts.length})` : ""}.zip`);
      }
      const say = [];
      if (missed.length) say.push(`${missed.length} file${missed.length > 1 ? "s" : ""} couldn’t be downloaded: ${missed.slice(0, 3).join(", ")}${missed.length > 3 ? "…" : ""}. Try again, or open the album in Google Drive.`);
      if (big.length) say.push(`${big.length} large video${big.length > 1 ? "s" : ""} not included. Open each one to download it.`);
      setNote(say.join(" ") || "Done. Look in your Downloads folder.");
      setPicking(false);
      setPicked(new Set());
    } catch {
      setNote("Download stopped.");
    }
    stop.current = null;
    setJob(null);
  }

  // Without a key the album still opens, in Google's own small viewer.
  if (!driveReady || failed) {
    return (
      <div className="flex flex-col items-start gap-6">
        {failed ? (
          <p className="max-w-[560px] text-lg leading-relaxed text-soft">The photos couldn’t be loaded here right now. You can still open the album in Google Drive.</p>
        ) : (
          <iframe
            title={`${title}, photos in Google Drive`}
            src={`https://drive.google.com/embeddedfolderview?id=${folderId(folder)}#grid`}
            className="h-[70svh] w-full rounded-card border border-line bg-surface"
          />
        )}
        <a href={driveLink} target="_blank" rel="noopener noreferrer" className={pillClass({})}>
          Open in Google Drive
        </a>
      </div>
    );
  }
  if (!groups) {
    return (
      <div role="status" className="flex flex-wrap gap-2 lg:gap-3">
        <span className="sr-only">Loading photos</span>
        {[1.5, 0.7, 1.5, 1.3, 1.5, 0.7, 1.5, 1].map((r, i) => (
          <span key={i} className="h-44 animate-pulse rounded-2xl bg-card lg:h-72" style={{ flex: `${r} 1 ${r * 180}px` }} />
        ))}
      </div>
    );
  }
  if (!all.length) return <p className="text-lg text-soft">Photos are on their way. Please check back soon.</p>;

  const chosen = all.filter((f) => picked.has(f.id));
  const toggle = (id: string) =>
    setPicked((s) => {
      const n = new Set(s);
      if (!n.delete(id)) n.add(id);
      return n;
    });

  return (
    <div>
      <div className="sticky top-[var(--header)] z-20 transition-[top] duration-500 ease-(--ease-expo) in-data-[header=away]:top-0 -mx-4 mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-bg/90 px-4 py-4 backdrop-blur-xl">
        <p className="text-[15px] text-muted">{picking ? `${chosen.length} chosen` : count(all)}</p>
        {download ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {picking ? (
              <>
                <button type="button" className={pillClass({ variant: "outline" })} onClick={() => { setPicking(false); setPicked(new Set()); }}>
                  Cancel
                </button>
                <button type="button" className={pillClass({})} disabled={!chosen.length || !!job} onClick={() => many(chosen, title)}>
                  Download {chosen.length || ""}
                </button>
              </>
            ) : (
              <>
                <button type="button" className={pillClass({ variant: "outline" })} disabled={!!job} onClick={() => setPicking(true)}>
                  Choose photos
                </button>
                <button type="button" className={pillClass({})} disabled={!!job} onClick={() => many(all, title)}>
                  Download all <span className="font-normal opacity-75">{sayMB(sizeOf(all))}</span>
                </button>
              </>
            )}
          </div>
        ) : null}
        <p role="status" className={cn("w-full text-[15px] text-soft", !note && "hidden")}>
          {note}
        </p>
      </div>

      {groups.map((g) => (
        <section key={g.id} className="mb-14">
          {g.name ? (
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[clamp(24px,2.4vw,34px)] font-semibold tracking-[-0.03em]">{g.name}</h2>
              {download && !picking && g.files.length > 1 ? (
                <button type="button" disabled={!!job} onClick={() => many(g.files, `${title} - ${g.name}`)} className="min-h-11 text-[15px] font-semibold hover:text-blue-light disabled:opacity-60">
                  Download these {g.files.length}
                </button>
              ) : null}
            </div>
          ) : null}
          <ul className="flex flex-wrap gap-2 lg:gap-3">
            {g.files.map((f) => {
              const i = all.indexOf(f);
              const on = picked.has(f.id);
              return (
                <li key={f.id} className="relative max-w-[calc(var(--r)*300px)] overflow-hidden rounded-2xl bg-card [flex:var(--r)_1_calc(var(--r)*110px)] lg:max-w-[calc(var(--r)*420px)] lg:[flex-basis:calc(var(--r)*200px)]" style={vars({ "--r": f.ratio })}>
                  <button
                    type="button"
                    data-cursor={picking ? undefined : "View"}
                    aria-pressed={picking ? on : undefined}
                    aria-label={`${picking ? "Choose" : "Open"} ${f.video ? "video" : "photo"} ${i + 1} of ${all.length}`}
                    onClick={() => (picking ? toggle(f.id) : setOpen(i))}
                    className="block w-full"
                  >
                    <span className="block" style={{ paddingBottom: `${100 / f.ratio}%` }} />
                    <DriveImage file={f} width={800} alt="" className={cn("absolute inset-0 h-full w-full object-cover transition-[scale,border-radius] duration-300", picking && on && "scale-[0.92] rounded-2xl")} />
                    {f.video ? (
                      <span aria-hidden="true" className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full bg-surface/90">
                        <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor"><path d="M2 1l15 9-15 9z" /></svg>
                      </span>
                    ) : null}
                    {picking ? (
                      <span aria-hidden="true" className={cn("absolute top-3 left-3 flex size-7 items-center justify-center rounded-full border-2 border-white text-sm font-bold text-white shadow", on ? "bg-[#0066DB]" : "bg-black/30")}>
                        {on ? "✓" : ""}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
            {/* Keeps the last row from stretching. */}
            <li aria-hidden="true" className="grow-[4]" />
          </ul>
        </section>
      ))}

      {download ? (
        <p className="text-[15px] text-muted">
          Trouble downloading?{" "}
          <a href={driveLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-text underline underline-offset-4 hover:text-blue-light">
            Open the album in Google Drive
          </a>
        </p>
      ) : null}

      {open !== null ? <Viewer files={all} at={open} go={setOpen} onDownload={download ? one : undefined} busy={!!job} /> : null}
      {job ? (
        <div role="status" className="on-dark fixed inset-x-4 bottom-5 z-[95] mx-auto flex max-w-[440px] items-center gap-4 rounded-3xl bg-bg p-4 pl-6 text-text shadow-2xl">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold">{job.label}</p>
            <p className="text-sm text-muted">{job.total ? `${sayMB(job.done)} of ${sayMB(job.total)}` : "Downloading"}</p>
            <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-text/15">
              <div className="h-full origin-left rounded-full bg-[#0078FF]" style={{ transform: `scaleX(${job.total ? Math.min(1, job.done / job.total) : 0.3})` }} />
            </div>
          </div>
          <button type="button" onClick={() => stop.current?.abort()} className="min-h-11 px-3 text-[15px] font-semibold">
            Stop
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Viewer({ files, at, go, onDownload, busy }: { files: DriveFile[]; at: number; go: (i: number | null) => void; onDownload?: (f: DriveFile) => void; busy: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const f = files[at];
  const step = useCallback((d: number) => go((at + d + files.length) % files.length), [at, files.length, go]);

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const was = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.documentElement.style.overflow = was;
      back?.focus({ preventScroll: true });
    };
  }, []);
  // The neighbours load early, so moving on feels instant.
  const near = files.length > 1 ? [files[(at + 1) % files.length], files[(at - 1 + files.length) % files.length]] : [];
  const round = "flex size-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/50 text-lg text-white transition-colors hover:bg-white hover:text-black disabled:opacity-50";

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${f.video ? "Video" : "Photo"} ${at + 1} of ${files.length}`}
      tabIndex={-1}
      data-lenis-prevent
      onKeyDown={(e) => {
        if (e.key === "Escape") go(null);
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "Tab") {
          const b = [...ref.current!.querySelectorAll<HTMLElement>("button:not(:disabled), iframe")];
          const edge = e.shiftKey ? b[0] : b.at(-1);
          if (document.activeElement === edge || document.activeElement === ref.current) {
            e.preventDefault();
            (e.shiftKey ? b.at(-1) : b[0])?.focus();
          }
        }
      }}
      onPointerDown={(e) => (x.current = e.clientX)}
      onPointerUp={(e) => {
        const d = e.clientX - x.current;
        if (e.pointerType !== "mouse" && Math.abs(d) > 60) step(d < 0 ? 1 : -1);
      }}
      className="fixed inset-0 z-[90] flex touch-pan-y flex-col bg-[#0A0C10] text-white outline-none"
    >
      <div className="flex items-center justify-between gap-3 p-4">
        <p className="min-w-0 truncate pl-2 text-[15px] tabular-nums">
          {at + 1} / {files.length}
        </p>
        <div className="flex gap-2.5">
          {onDownload ? (
            <button type="button" disabled={busy} onClick={() => onDownload(f)} className="min-h-12 rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-colors hover:bg-[#CFE3FF] disabled:opacity-60">
              Download
            </button>
          ) : null}
          <button type="button" aria-label="Close" onClick={() => go(null)} className={round}>
            ✕
          </button>
        </div>
      </div>
      <div className="relative min-h-0 flex-1">
        {f.video ? (
          <iframe key={f.id} title={f.name} src={`https://drive.google.com/file/d/${f.id}/preview`} allow="autoplay; fullscreen" className="absolute inset-0 h-full w-full" />
        ) : (
          <DriveImage key={f.id} file={f} width={2000} alt={`Photo ${at + 1}`} eager className="absolute inset-0 h-full w-full object-contain" />
        )}
        {near.filter((n) => !n.video).map((n) => (
          <DriveImage key={`near-${n.id}`} file={n} width={2000} alt="" eager className="hidden" />
        ))}
      </div>
      {files.length > 1 ? (
        <div className="flex justify-center gap-3 p-4">
          <button type="button" aria-label="Previous" onClick={() => step(-1)} className={round}>
            ←
          </button>
          <button type="button" aria-label="Next" onClick={() => step(1)} className={round}>
            →
          </button>
        </div>
      ) : null}
    </div>
  );
}
