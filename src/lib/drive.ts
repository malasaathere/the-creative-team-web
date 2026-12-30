/**
 * Reads photo albums straight from Google Drive in the visitor's browser. Works for folders shared
 * with "Anyone with the link"; the key only opens what is already public.
 */
const KEY = process.env.NEXT_PUBLIC_DRIVE_KEY;
const API = "https://www.googleapis.com/drive/v3/files";
const FOLDER = "application/vnd.google-apps.folder";

export const driveReady = !!KEY;

export type DriveFile = {
  id: string;
  name: string;
  mimeType: string;
  /** Bytes. */
  size: number;
  /** Width divided by height, as the photo is seen. */
  ratio: number;
  video: boolean;
  thumbnailLink?: string;
};
export type DriveGroup = { id: string; name: string; files: DriveFile[] };

type Raw = {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  thumbnailLink?: string;
  imageMediaMetadata?: { width?: number; height?: number; rotation?: number };
  videoMediaMetadata?: { width?: number; height?: number };
};

export function folderId(link: string) {
  return link.match(/\/folders\/([\w-]{10,})/)?.[1] ?? link.match(/[?&]id=([\w-]{10,})/)?.[1] ?? "";
}

async function request(url: string, signal?: AbortSignal) {
  for (let go = 0; ; go++) {
    const res = await fetch(url, { signal });
    if (res.ok) return res;
    // Google asks for a short pause when many people download at once.
    if ((res.status === 429 || res.status === 403 || res.status >= 500) && go < 2) {
      await new Promise((r) => setTimeout(r, 900 * 2 ** go));
      continue;
    }
    throw new Error(`Drive answered ${res.status}`);
  }
}

async function children(id: string, first?: number, signal?: AbortSignal) {
  const out: Raw[] = [];
  let page = "";
  do {
    const q = new URLSearchParams({
      key: KEY!,
      q: `'${id}' in parents and trashed = false${first ? " and mimeType contains 'image/'" : ""}`,
      fields: "nextPageToken,files(id,name,mimeType,size,thumbnailLink,imageMediaMetadata(width,height,rotation),videoMediaMetadata(width,height))",
      orderBy: "name_natural",
      pageSize: String(first ?? 1000),
      supportsAllDrives: "true",
      includeItemsFromAllDrives: "true",
      ...(page ? { pageToken: page } : {}),
    });
    const data = (await (await request(`${API}?${q}`, signal)).json()) as { files: Raw[]; nextPageToken?: string };
    out.push(...data.files);
    page = first ? "" : (data.nextPageToken ?? "");
  } while (page);
  return out;
}

function toFiles(list: Raw[]): DriveFile[] {
  return list
    .filter((f) => /^(image|video)\//.test(f.mimeType))
    .map((f) => {
      const m = f.imageMediaMetadata ?? f.videoMediaMetadata;
      const turned = (f.imageMediaMetadata?.rotation ?? 0) % 2 === 1;
      const r = m?.width && m.height ? (turned ? m.height / m.width : m.width / m.height) : 1.5;
      const video = f.mimeType.startsWith("video/");
      return { id: f.id, name: f.name, mimeType: f.mimeType, size: Number(f.size ?? 0), ratio: Math.min(2.6, Math.max(0.5, r)), video, thumbnailLink: f.thumbnailLink };
    });
}

/** The folder's own photos, then one group for each folder inside it. */
export async function loadAlbum(link: string, signal?: AbortSignal): Promise<DriveGroup[]> {
  const id = folderId(link);
  if (!id) throw new Error("Not a Drive folder link");
  const top = await children(id, undefined, signal);
  const inside = await Promise.all(
    top.filter((f) => f.mimeType === FOLDER).map(async (f) => ({ id: f.id, name: f.name, files: toFiles(await children(f.id, undefined, signal)) })),
  );
  return [{ id, name: "", files: toFiles(top) }, ...inside].filter((g) => g.files.length);
}

/** The first photo, for an album without a cover of its own. */
export async function firstPhoto(link: string, signal?: AbortSignal): Promise<DriveFile | undefined> {
  const id = folderId(link);
  if (!id) return undefined;
  const own = toFiles(await children(id, 1, signal))[0];
  return own ?? (await loadAlbum(link, signal))[0]?.files.find((f) => !f.video);
}

export function photoUrl(f: DriveFile, width: number) {
  return f.thumbnailLink && /=s\d+/.test(f.thumbnailLink) ? f.thumbnailLink.replace(/=s\d+.*$/, `=w${width}`) : backupUrl(f, width);
}
export function backupUrl(f: DriveFile, width: number) {
  return `https://drive.google.com/thumbnail?id=${f.id}&sz=w${width}`;
}
/** Google's own download page, for files too big to pass through the browser's memory. */
export function directUrl(f: DriveFile) {
  return `https://drive.google.com/uc?export=download&id=${f.id}`;
}

/** The original file, in full quality. */
export async function fetchFile(f: DriveFile, onBytes: (n: number) => void, signal?: AbortSignal): Promise<Blob> {
  const res = await request(`${API}/${f.id}?alt=media&supportsAllDrives=true&key=${KEY}`, signal);
  const reader = res.body!.getReader();
  const parts: BlobPart[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    onBytes(value.byteLength);
  }
  return new Blob(parts, { type: f.mimeType });
}

export function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
