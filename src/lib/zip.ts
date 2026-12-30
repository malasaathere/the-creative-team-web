/** Packs files into one .zip in the browser, without compressing them (photos already are). */
const table = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

async function crc32(blob: Blob) {
  let c = 0xffffffff;
  // In slices, so a big file is never in memory twice.
  for (let at = 0; at < blob.size; at += 4_194_304) {
    const bytes = new Uint8Array(await blob.slice(at, at + 4_194_304).arrayBuffer());
    for (let i = 0; i < bytes.length; i++) c = table[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export async function zip(files: { name: string; blob: Blob }[]): Promise<Blob> {
  const parts: BlobPart[] = [];
  const index: BlobPart[] = [];
  let at = 0;
  let indexSize = 0;
  const used = new Set<string>();
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

  for (const f of files) {
    // Two photos can share a name in Drive, but not in a zip.
    let name = f.name;
    for (let n = 2; used.has(name.toLowerCase()); n++) name = f.name.replace(/(\.[^./]*)?$/, (ext) => ` (${n})${ext}`);
    used.add(name.toLowerCase());
    const path = new TextEncoder().encode(name);
    const crc = await crc32(f.blob);
    // version, UTF-8 names, stored, time, date, crc, size, size, name length, extra length
    const common = (v: DataView, o: number) => {
      v.setUint16(o, 20, true);
      v.setUint16(o + 2, 0x0800, true);
      v.setUint16(o + 4, 0, true);
      v.setUint16(o + 6, time, true);
      v.setUint16(o + 8, date, true);
      v.setUint32(o + 10, crc, true);
      v.setUint32(o + 14, f.blob.size, true);
      v.setUint32(o + 18, f.blob.size, true);
      v.setUint16(o + 22, path.length, true);
    };
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    common(local, 4);
    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    common(entry, 6);
    entry.setUint32(42, at, true);
    parts.push(local.buffer as ArrayBuffer, path, f.blob);
    index.push(entry.buffer as ArrayBuffer, path);
    at += 30 + path.length + f.blob.size;
    indexSize += 46 + path.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, indexSize, true);
  end.setUint32(16, at, true);
  return new Blob([...parts, ...index, end.buffer as ArrayBuffer], { type: "application/zip" });
}
