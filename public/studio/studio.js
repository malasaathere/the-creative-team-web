// The studio: edit everything on the website. Nothing here changes the site until Publish.
import * as gh from "./github.js?v=2";
import { sections, SOCIAL } from "./schema.js?v=4";

const $ = (id) => document.getElementById(id);
/** el("button", { class: "btn", onclick }, "Text", child) */
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "class") n.className = v;
    else if (k === "value" || k === "checked" || k === "disabled" || k === "draggable" || k === "open") n[k] = v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  n.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
  return n;
}
const get = (o, k) => (k ? k.split(".").reduce((a, p) => a?.[p], o) : o);
const set = (o, k, v) => { const p = k.split("."), last = p.pop(); get(o, p.join("."))[last] = v; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const move = (a, i, k) => a.splice(k, 0, a.splice(i, 1)[0]);

let doc = null, ids = {}, base = {}, busy = false, live = null;
let blobs = new Map(), old = new Map();
const urls = new Map(), past = [];
let lastKey = null;

/* ---------- changes ---------- */
const texts = (d) => Object.fromEntries(gh.FILES.map((f) => [f, gh.write(d[f])]));
const changed = () => gh.FILES.filter((f) => gh.write(doc[f]) !== base[f]);
/** Runs a change that Undo can take back. Typing in one box counts as one change. */
function edit(fn, key = null) {
  if (!key || key !== lastKey) { past.push(JSON.stringify(doc)); if (past.length > 80) past.shift(); }
  lastKey = key; fn(); save(); status();
}
function undo() { if (!past.length || busy) return; doc = JSON.parse(past.pop()); lastKey = null; hideToast(); save(); draw(); }

/* ---------- unpublished work stays on this device ---------- */
const db = new Promise((ok, no) => { const r = indexedDB.open("crentive-studio", 1); r.onupgradeneeded = () => r.result.createObjectStore("draft"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
db.catch(() => {});
const inDb = async (mode, fn) => { const s = (await db).transaction("draft", mode).objectStore("draft"); return new Promise((ok, no) => { const r = fn(s); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
let saving = Promise.resolve(), timer = 0;
function save() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const used = pictures(doc), clean = !changed().length;
    const draft = { doc: structuredClone(doc), ids, base, blobs: [...blobs].filter(([p]) => used.has(p)), old: [...old] };
    saving = saving.then(() => inDb("readwrite", (s) => (clean ? s.delete("now") : s.put(draft, "now"))))
      .catch(() => toast("This browser couldn’t save your unpublished changes. Publish before you close this page."));
  }, 250);
}

/* ---------- pictures ---------- */
function pictures(value, out = new Set()) {
  if (Array.isArray(value)) value.forEach((v) => pictures(v, out));
  else if (value && typeof value === "object") { if (typeof value.src === "string") out.add(value.src); Object.values(value).forEach((v) => pictures(v, out)); }
  return out;
}
function urlOf(src) {
  if (blobs.has(src)) { if (!urls.has(src)) urls.set(src, URL.createObjectURL(blobs.get(src))); return urls.get(src); }
  return ".." + src;
}
/** A picture published a moment ago may not be on the site yet, so fall back to the repository's own copy. */
function img(src, props = {}) {
  const n = el("img", { alt: "", draggable: false, ...props });
  n.addEventListener("error", () => { if (n.dataset.raw) return; n.dataset.raw = "1"; n.src = `https://raw.githubusercontent.com/${gh.OWNER}/${gh.REPO}/${gh.BRANCH}/public${src}`; });
  n.src = urlOf(src);
  return n;
}
const standIn = (m) => m?.src?.includes("/placeholders/");
let picked = null;
const choose = (fn) => { picked = fn; $("file").value = ""; $("file").click(); };
$("file").addEventListener("change", () => { const f = $("file").files[0]; if (f) picked?.(f); });

/** Shrinks a photo so the website stays fast, and returns its new path. */
async function take(file) {
  let bmp;
  const url = URL.createObjectURL(file);
  try { bmp = new Image(); bmp.src = url; await bmp.decode(); }
  catch { throw new Error(/hei[cf]/i.test(file.type + file.name) ? "This browser can’t open HEIC photos. Use Safari, or export the photo as JPG first." : "This file couldn’t be opened as a picture. Try a JPG or PNG."); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  const w0 = bmp.naturalWidth || 1600, h0 = bmp.naturalHeight || 1200;
  const draw = (max) => { const s = Math.min(1, max / Math.max(w0, h0)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w0 * s)); c.height = Math.max(1, Math.round(h0 * s)); const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(bmp, 0, 0, c.width, c.height); return c; };
  const tiny = draw(64), px = tiny.getContext("2d").getImageData(0, 0, tiny.width, tiny.height).data;
  let clear = false; for (let i = 3; i < px.length; i += 4) if (px[i] < 250) { clear = true; break; }
  const as = (c, type, q) => new Promise((ok) => c.toBlob(ok, type, q));
  let big = draw(2000), blob = await as(big, "image/webp", 0.86);
  if (!blob || blob.type !== "image/webp") blob = clear ? await as(draw(1400), "image/png") : await as(big, "image/jpeg", 0.88);
  if (!blob) throw new Error("This picture is too large for the browser. Make it smaller and try again.");
  const name = file.name.replace(/\.\w+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "photo";
  const path = `/images/uploads/${name}-${uid()}.${{ "image/webp": "webp", "image/png": "png" }[blob.type] || "jpg"}`;
  blobs.set(path, blob);
  return path;
}
async function place(file, put) {
  try { toast("Getting the picture ready…"); const path = await take(file); hideToast(); edit(() => put(path)); draw(true); }
  catch (e) { toast(e.message); }
}

/* ---------- choices ---------- */
function options(f) {
  if (f.options) return f.options;
  if (f.from === "social") return SOCIAL.map((s) => [s, s]);
  if (f.from === "services") return doc.services.map((s) => [s.slug, s.name]);
  return [["/work", "The Work page"], ...doc.projects.filter((p) => p.slug).map((p) => [`/work/${p.slug}`, `Project: ${p.title || "Untitled"}`]),
    ...doc.services.flatMap((s) => [[`/work?service=${s.slug}`, `Work page, only ${s.shortName}`], [`/services/${s.slug}`, `Service page: ${s.shortName}`]])];
}

/* ---------- fields ---------- */
let n = 0;
const wrap = (f, input, extra) => {
  const id = "f" + ++n; input.id = id;
  return el("div", { class: "field" }, f.label ? el("label", { for: id }, f.label) : null, input, f.hint ? el("small", {}, f.hint) : null, extra);
};
const mark = (input) => { const v = /\[[^\]]+\]/.test(input.value); input.classList.toggle("todo", v); };
function grow(t) { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; }
function box(f, value, put, o = {}) {
  const key = {};
  const t = el(o.area ? "textarea" : "input", { ...(o.area ? { rows: f.rows || 3 } : { type: f.kind === "drive" ? "url" : f.kind || "text" }), placeholder: f.place, inputmode: o.mode, "aria-label": f.label ? null : o.name, value,
    oninput: () => { edit(() => put(t.value), key); mark(t); if (o.area) grow(t); t.closest(".item")?.dispatchEvent(new Event("rename")); }, onblur: () => { lastKey = null; } });
  mark(t);
  if (o.area) requestAnimationFrame(() => t.isConnected && grow(t));
  return t;
}
const draws = {
  text: (f, o) => wrap(f, box(f, get(o, f.k) ?? "", (v) => set(o, f.k, v))),
  area: (f, o) => wrap(f, box(f, get(o, f.k) ?? "", (v) => set(o, f.k, v), { area: true })),
  lines: (f, o) => wrap(f, box({ rows: 4, ...f }, (get(o, f.k) || []).join("\n"), (v) => set(o, f.k, v.split("\n").map((s) => s.trim()).filter(Boolean)), { area: true })),
  paras: (f, o) => wrap(f, box({ rows: 8, ...f }, (get(o, f.k) || []).join("\n\n"), (v) => { const p = v.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean); set(o, f.k, p.length ? p : [""]); }, { area: true })),
  price: (f, o) => {
    const v = get(o, f.k), t = box(f, v == null ? "" : String(v), (s) => { const d = s.replace(/[^\d]/g, ""); set(o, f.k, d ? Math.min(+d, 99999999) : null); }, { mode: "numeric" });
    const out = el("small", { class: "sum" }); const say = () => { const x = get(o, f.k); out.textContent = x == null ? "" : `Shows as LKR ${x.toLocaleString("en-LK")}`; };
    t.addEventListener("input", say); t.addEventListener("blur", () => { t.value = get(o, f.k) ?? ""; }); say();
    return wrap(f, t, out);
  },
  select: (f, o) => {
    const now = get(o, f.k), list = options(f);
    if (!list.some(([v]) => v === now)) list.push([now, now]);
    const s = el("select", { onchange: () => { edit(() => set(o, f.k, s.value)); s.closest(".item")?.dispatchEvent(new Event("rename")); } }, list.map(([v, l]) => el("option", { value: v, selected: v === now }, l)));
    return wrap(f, s);
  },
  many: (f, o) => el("fieldset", { class: "field many" }, el("legend", {}, f.label), options(f).filter(([v]) => v !== o.service).map(([v, l]) => {
    const has = () => get(o, f.k) || [];
    return el("label", { class: "chip" }, el("input", { type: "checkbox", checked: has().includes(v), onchange: (e) => edit(() => { const a = has().filter((x) => x !== v); if (e.target.checked) a.push(v); set(o, f.k, a); }) }), el("span", {}, l));
  })),
  check: (f, o) => el("label", { class: "check" }, el("input", { type: "checkbox", role: "switch", checked: !!get(o, f.k), onchange: (e) => edit(() => set(o, f.k, e.target.checked)) }), el("span", {}, f.label)),
  pic: (f, o) => picture(f, get(o, f.k)),
  note: (f) => el("p", { class: "soft" }, f.text),
  pics: (f, o) => many({ ...f, one: "picture", name: "alt", grid: true, fields: [{ t: "pic", k: "", label: "", ratio: f.ratio, fixed: f.fixed }], fresh: { alt: "", placeholder: "Photo" } }, o),
  arch: (f, o) => el("div", { class: "field" }, el("span", { class: "lab" }, f.label), el("div", { class: "items is-grid" }, get(o, f.k).flat().map((m) => el("div", { class: "item" }, picture({ fixed: true, ratio: "3 / 4" }, m))))),
  items: (f, o) => many(f, o),
  group: (f, o) => {
    const kids = f.fields.map((x) => draws[x.t](x, o));
    if (!f.fold) return el("section", { class: "group" }, el("h2", {}, f.title), kids);
    const d = el("details", { class: "group", open: folds.has(f.title) }, el("summary", {}, el("h2", {}, f.title)), kids);
    d.addEventListener("toggle", () => { folds[d.open ? "add" : "delete"](f.title); d.querySelectorAll("textarea").forEach(grow); });
    return d;
  },
};
const folds = new Set();

/** A picture: replace it, describe it, and mark the part that must stay in view. */
function picture(f, m) {
  const swap = (path) => { m.src = path; delete m.position; if (!f.noAlt) m.alt = ""; };
  const change = () => choose((file) => place(file, swap));
  const frame = el("div", { class: "frame" });
  const out = el("div", { class: "field pic" }, f.label ? el("span", { class: "lab" }, f.label) : null);
  if (m.src) {
    const at = () => (m.position || "50% 50%").split(" ").map(parseFloat);
    const dot = el("i", { class: "dot" }), full = img(m.src), crop = img(m.src);
    const say = () => { const [x, y] = at(); dot.style.left = x + "%"; dot.style.top = y + "%"; crop.style.objectPosition = `${x}% ${y}%`; };
    const put = (x, y, key) => { edit(() => { m.position = `${Math.round(Math.max(0, Math.min(100, x)))}% ${Math.round(Math.max(0, Math.min(100, y)))}%`; }, key); say(); };
    const pad = f.contain ? el("div", { class: "full" }, full) : el("button", { type: "button", class: "full", "aria-label": "Choose the part that must stay in view. Arrow keys move the point.",
      onclick: (e) => { if (!e.detail) return; const r = full.getBoundingClientRect(); put(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100); },
      onkeydown: (e) => { const d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]; if (d) { e.preventDefault(); const [x, y] = at(); put(x + d[0], y + d[1], pad); } } }, full, dot);
    const view = el("div", { class: "crop" }, crop); view.style.aspectRatio = f.ratio || "4 / 3";
    frame.append(pad, ...(f.contain ? [] : [view])); say();
    if (standIn(m)) frame.append(el("span", { class: "tag" }, "Stand-in photo"));
  } else frame.append(el("button", { type: "button", class: "none", onclick: change }, el("b", { "aria-hidden": "true" }, "+"), "Add a picture"));
  frame.addEventListener("dragover", (e) => { if ([...e.dataTransfer.types].includes("Files")) { e.preventDefault(); frame.classList.add("over"); } });
  frame.addEventListener("dragleave", () => frame.classList.remove("over"));
  frame.addEventListener("drop", (e) => { const file = e.dataTransfer.files[0]; if (file) { e.preventDefault(); e.stopPropagation(); frame.classList.remove("over"); place(file, swap); } });
  out.append(frame);
  if (m.src) {
    out.append(el("div", { class: "row" }, el("button", { type: "button", class: "btn quiet small", onclick: change }, "Change picture"),
      f.fixed ? null : el("button", { type: "button", class: "btn quiet small", onclick: () => { edit(() => { delete m.src; delete m.position; m.placeholder ||= "Photo"; }); draw(true); } }, "Remove picture")));
    if (!f.contain) out.append(el("small", {}, "Click the part of the photo that must always stay in view."));
    if (!f.noAlt) { const t = { label: "What the picture shows", hint: "Read aloud to people who can’t see it.", k: "alt" }; out.append(draws.text(t, m)); }
  }
  if (f.hint) out.append(el("small", {}, f.hint));
  return out;
}

/** A list of small things: links, people, questions, pictures. */
function many(f, o) {
  const list = get(o, f.k), again = (focus) => { draw(true); if (focus) $("page").querySelector(focus)?.focus(); };
  const name = (x) => (f.name ? x[f.name] : x.title || x.name || x.q) || "";
  const rows = list.map((x, i) => {
    const title = el("b", {}, name(x) || (f.grid ? `Picture ${i + 1}` : `New ${f.one}`));
    const say = `${f.one} ${i + 1}`;
    const tools = f.fixed ? null : el("span", { class: "tools" },
      el("button", { type: "button", class: "ico", "aria-label": `Move ${say} earlier`, disabled: !i, onclick: () => { edit(() => move(list, i, i - 1)); again(); } }, "↑"),
      el("button", { type: "button", class: "ico", "aria-label": `Move ${say} later`, disabled: i === list.length - 1, onclick: () => { edit(() => move(list, i, i + 1)); again(); } }, "↓"),
      el("button", { type: "button", class: "ico bad", "aria-label": `Remove ${say}`, disabled: list.length <= (f.min || 0), onclick: () => { edit(() => list.splice(i, 1)); again(); toast(`Removed.`, true); } }, "×"));
    const kids = f.fields.map((x2) => draws[x2.t](x2, x));
    const row = f.fold ? el("details", { class: "item" }, el("summary", {}, title), kids) : el("div", { class: "item" }, f.grid && f.fixed ? null : el("header", {}, title, tools), kids);
    row.addEventListener("rename", () => { if (!f.grid) title.textContent = name(x) || `New ${f.one}`; });
    if (f.fold) row.addEventListener("toggle", () => row.querySelectorAll("textarea").forEach(grow));
    return row;
  });
  return el("div", { class: "field" }, f.label ? el("span", { class: "lab" }, f.label) : null, f.hint ? el("small", {}, f.hint) : null, el("div", { class: "items" + (f.grid ? " is-grid" : "") }, rows),
    f.fixed ? null : el("button", { type: "button", class: "btn quiet add", onclick: () => { if (f.grid) return choose((file) => place(file, (src) => list.push({ src, alt: "" }))); edit(() => list.push(structuredClone(f.fresh))); again(".items > .item:last-child input, .items > .item:last-child textarea"); } }, `Add a ${f.one}`));
}

/* ---------- what still needs attention ---------- */
function walk(fields, o, see) {
  for (const f of fields) {
    if (f.t === "group") walk(f.fields, o, see);
    else if (f.t === "items") get(o, f.k).forEach((x) => walk(f.fields, x, see));
    else if (f.t === "pics") get(o, f.k).forEach((m) => see({ t: "pic", label: "Picture" }, m));
    else if (f.t === "arch") get(o, f.k).flat().forEach((m) => see({ t: "pic", label: "Picture" }, m));
    else see(f, get(o, f.k));
  }
}
/** Every place in the studio, one by one: [section, position in its list, fields, what they belong to, name]. */
function places() {
  return sections.flatMap((s) => (s.list ? doc[s.list].map((x, i) => [s, i, s.fields, x, s.name(x) || `New ${s.one}`]) : s.fields ? [[s, null, s.fields, doc, s.title]] : []));
}
function todo() {
  return places().map(([s, i, fields, o, name]) => {
    const c = { text: 0, price: 0, photo: 0 };
    walk(fields, o, (f, v) => {
      if (f.t === "price" && v == null) c.price++;
      else if (f.t === "pic") { if ((!v?.src && !f.optional) || standIn(v)) c.photo++; }
      else for (const x of [v].flat()) if (typeof x === "string" && /\[[^\]]+\]/.test(x)) c.text++;
    });
    return { s, i, name, c, all: c.text + c.price + c.photo };
  });
}
function problems() {
  const out = [];
  for (const [s, i, fields, o, name] of places()) walk(fields, o, (f, v) => {
    const say = (why) => out.push({ s, i, why: `${name}: ${why}` });
    if (f.need && !String(v ?? "").trim()) say(`“${f.label}” is empty.`);
    else if (f.kind === "url" && !/^https?:\/\/[^\s]+\.[^\s]+/.test(v)) say("a link should start with https://");
    else if (f.kind === "drive" && !/^https:\/\/drive\.google\.com\/.*(folders\/|[?&]id=)[\w-]{10,}/.test(v)) say("paste the link of a Google Drive folder. It has “/folders/” in it.");
    else if (f.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) say("the email address doesn’t look right.");
  });
  return out;
}
/** New projects and products get their address from their name; the address then stays the same. */
function tidy() {
  for (const s of doc.services) for (const p of s.packages) if (!p.id) p.id = `${s.slug}-${uid()}`;
  for (const [list, name] of [["projects", "title"], ["albums", "title"], ["products", "name"]]) for (const x of doc[list]) if (!x.slug && x[name].trim()) {
    let b = x[name].toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || list.slice(0, -1) + "-" + uid();
    // An album that isn't listed gets an address nobody can guess.
    if (x.listed === false) b += "-" + uid();
    let s = b; for (let k = 2; doc[list].some((y) => y !== x && y.slug === s); k++) s = `${b}-${k}`;
    x.slug = s;
  }
  const there = new Set(doc.projects.map((p) => `/work/${p.slug}`));
  for (const c of doc.home.crafts) if (c.work.href.startsWith("/work/") && !there.has(c.work.href)) c.work.href = "/work";
  for (const p of doc.projects) if (p.alsoIn) p.alsoIn = p.alsoIn.filter((x) => x !== p.service);
}

/* ---------- the page ---------- */
const where = () => { const [id, i] = location.hash.slice(1).split("/"); const s = sections.find((x) => x.id === id) || sections[0]; return { s, i: s.list && i !== undefined && doc[s.list][+i] ? +i : null }; };
const go = (s, i = null) => { location.hash = s.id + (i === null ? "" : "/" + i); };
addEventListener("hashchange", () => { if (!doc) return; tidy(); lastKey = null; draw(); scrollTo(0, 0); $("page").focus({ preventScroll: true }); });
const site = (path, label = "See this page") => el("a", { class: "see", href: "../" + path, target: "_blank", rel: "noopener" }, label, el("span", { "aria-hidden": "true" }, " ↗"));

function draw(stay = false) {
  const { s, i } = where(), y = scrollY, page = $("page"), open = stay ? [...page.querySelectorAll("details")].map((d) => d.open) : [];
  $("side").replaceChildren(...sections.map((x) => el("a", { href: "#" + x.id, "aria-current": x === s ? "page" : null }, x.title)));
  const side = $("side"), on = side.querySelector("[aria-current]");
  side.scrollLeft = on.offsetLeft - side.offsetLeft - 60;
  if (s.id === "start") page.replaceChildren(...start());
  else if (s.list && i === null) page.replaceChildren(...listOf(s));
  else {
    const o = s.list ? doc[s.list][i] : doc;
    page.replaceChildren(
      s.list ? el("a", { class: "back", href: "#" + s.id }, "← ", s.title) : "",
      el("div", { class: "top" }, el("h1", {}, s.list ? s.name(o) || `New ${s.one}` : s.title), s.list ? (o.slug && base[s.list].includes(`"slug": "${o.slug}"`) ? site(s.page1(o)) : null) : s.page !== undefined ? site(s.page) : null),
      ...(s.intro && !s.list ? [el("p", { class: "intro" }, s.intro)] : []),
      ...s.fields.map((f) => draws.group(f, o)),
      ...(s.list && !s.fixed ? [el("div", { class: "end" }, el("button", { type: "button", class: "btn danger", disabled: doc[s.list].length <= s.min, onclick: () => remove(s, i) }, `Remove this ${s.one}`))] : []),
    );
  }
  if (stay) { page.querySelectorAll("details").forEach((d, k) => { if (open[k] && page.querySelectorAll("details").length === open.length) d.open = true; }); scrollTo(0, y); }
  status();
}
async function remove(s, i) {
  const x = doc[s.list][i];
  if (!(await ask(`Remove “${s.name(x) || "this " + s.one}”?`, "It leaves the website the next time you publish. You can press Undo until then.", "Remove"))) return;
  edit(() => { doc[s.list].splice(i, 1); tidy(); }); go(s);
}
let dragged = null;
function listOf(s) {
  const list = doc[s.list], shift = (a, b) => { if (b < 0 || b >= list.length || a === b) return; edit(() => move(list, a, b)); draw(true); };
  const cards = list.map((x, i) => {
    const m = s.cover(x), name = s.name(x) || `New ${s.one}`;
    const face = el("a", { class: "face", href: `#${s.id}/${i}`, draggable: false }, m?.src ? img(m.src) : el("span", { class: "blank" }, "No picture yet"), el("span", { class: "cap" }, el("b", {}, name), el("i", {}, s.meta(x, i))));
    const pic = face.querySelector("img"); if (pic && m.position) pic.style.objectPosition = m.position;
    const li = el("li", { draggable: true }, face, el("span", { class: "tools" },
      el("button", { type: "button", class: "ico", "aria-label": `Move ${name} earlier`, disabled: !i, onclick: () => shift(i, i - 1) }, "←"),
      el("button", { type: "button", class: "ico", "aria-label": `Move ${name} later`, disabled: i === list.length - 1, onclick: () => shift(i, i + 1) }, "→")));
    li.addEventListener("dragstart", (e) => { dragged = i; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", name); li.classList.add("lifted"); });
    li.addEventListener("dragend", () => { dragged = null; li.classList.remove("lifted"); });
    li.addEventListener("dragover", (e) => { if (dragged !== null) { e.preventDefault(); li.classList.add("over"); } });
    li.addEventListener("dragleave", () => li.classList.remove("over"));
    li.addEventListener("drop", (e) => { if (dragged !== null) { e.preventDefault(); shift(dragged, i); } });
    return li;
  });
  return [el("div", { class: "top" }, el("h1", {}, s.title), site(s.page)), el("p", { class: "intro" }, s.intro), ...(s.before || []).map((f) => draws.group(f, doc)),
    el("ul", { class: "cards" }, cards, s.fixed ? null : el("li", {}, el("button", { type: "button", class: "new", onclick: () => { edit(() => list.unshift(s.fresh())); go(s, 0); } }, el("b", { "aria-hidden": "true" }, "+"), `Add ${/^[aeiou]/.test(s.one) ? "an" : "a"} ${s.one}`)))];
}
function start() {
  const list = todo().filter((x) => x.all), sum = (k) => list.reduce((a, x) => a + x.c[k], 0);
  const say = (c) => [c.text && `${c.text} text${c.text > 1 ? "s" : ""}`, c.price && `${c.price} price${c.price > 1 ? "s" : ""}`, c.photo && `${c.photo} photo${c.photo > 1 ? "s" : ""}`].filter(Boolean).join(", ");
  const total = sum("text") + sum("price") + sum("photo");
  const hist = el("div", { class: "hist" }, el("p", { class: "soft" }, "Loading…"));
  gh.versions().then((vs) => hist.replaceChildren(el("ul", {}, vs.map((v, k) => el("li", {}, el("span", {}, el("b", {}, new Date(v.date).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })), el("i", {}, k ? v.message : `${v.message} (on the site now)`)),
    k ? el("button", { type: "button", class: "btn quiet small", onclick: () => restore(v) }, "Bring back") : null)))), () => hist.replaceChildren(el("p", { class: "soft" }, "Earlier versions couldn’t be loaded right now.")));
  return [el("div", { class: "top" }, el("h1", {}, "Your website"), site("", "Open the website")),
    el("p", { class: "intro" }, "Choose a part on the left, change it, then press Publish. Visitors see nothing until you do."),
    el("section", { class: "group" }, el("h2", {}, total ? `${total} things to fill in` : "Everything is filled in"),
      total ? el("p", { class: "soft" }, "Texts in [square brackets], missing prices and stand-in photos. They show on the live site, so start with the ones visitors notice first.") : null,
      total ? el("ul", { class: "todo-list" }, list.map((x) => el("li", {}, el("a", { href: "#" + x.s.id + (x.i === null ? "" : "/" + x.i) }, el("b", {}, x.name), el("i", {}, say(x.c)))))) : null),
    el("section", { class: "group" }, el("h2", {}, "Earlier versions"), el("p", { class: "soft" }, "Bring one back to look at it here. It only goes on the site if you publish it."), hist),
    el("button", { type: "button", class: "link", onclick: () => location.reload() }, "Lock the studio")];
}
async function restore(v) {
  if (busy) return;
  try {
    toast("Getting that version…");
    const was = await gh.version(v.sha);
    for (const [p, id] of was.files) if (p.startsWith("public/images/uploads/")) old.set(p, id);
    edit(() => { doc = fill(was.doc, doc); }); draw(); toast("That version is back in the studio. Publish to put it on the site.", true);
  } catch { toast("That version is too old to bring back here."); }
}

function status(text) {
  const c = doc ? changed().length : 0;
  $("undo").disabled = !past.length || busy;
  $("publish").disabled = !c || busy;
  $("state").textContent = text ?? (c ? "Changes not published yet" : live === "working" ? "Updating the site, about 2 minutes" : live === "live" ? "Your changes are live" : live === "failed" ? "The last update didn’t go through" : "Everything is published");
}
$("undo").addEventListener("click", undo);
addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === "z" && doc && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); undo(); } });

/* ---------- publishing ---------- */
/** The site changed since this page was opened: take its news, keep what was changed here. */
function rebase(now) {
  const mine = new Set(changed()), both = [...mine].filter((f) => now.ids[f] !== ids[f]);
  for (const f of gh.FILES) if (!mine.has(f)) doc[f] = now.doc[f];
  return both;
}
/** Parts added to the studio since `mine` was saved, taken from `now`. */
function fill(mine, now) {
  for (const f of Object.keys(now)) {
    if (!(f in mine)) mine[f] = structuredClone(now[f]);
    else if (!Array.isArray(now[f])) for (const k of Object.keys(now[f])) if (!(k in mine[f])) mine[f][k] = structuredClone(now[f][k]);
  }
  return Object.fromEntries(gh.FILES.filter((f) => f in mine).map((f) => [f, mine[f]]));
}
const partName = { site: "Contact & links", home: "Home page pictures", services: "Services & prices", projects: "Work", albums: "Albums", products: "Shop", people: "Team & quotes", pages: "Page texts" };
async function settle(now) {
  const both = rebase(now);
  if (both.length) {
    const keep = await ask("Someone else changed the same part", `${both.map((f) => partName[f]).join(", ")} also changed on the website since you started. Which version do you want to keep?`, "Keep mine", "Use the website’s");
    if (!keep) for (const f of both) doc[f] = now.doc[f];
  }
  ids = now.ids; base = texts(now.doc); past.length = 0; tidy();
}
$("publish").addEventListener("click", async () => {
  if (busy) return;
  document.activeElement?.blur(); tidy();
  const wrong = problems();
  if (wrong.length) { go(wrong[0].s, wrong[0].i); return toast(wrong[0].why + (wrong.length > 1 ? ` (and ${wrong.length - 1} more)` : "")); }
  busy = true; status("Publishing…"); document.body.classList.add("busy");
  try {
    for (let go = 0; ; go++) {
      const list = changed();
      if (!list.length) break;
      try {
        const sha = await gh.publish({ doc, ids, changed: list, blobs, used: pictures(doc), old, message: `Update ${list.map((f) => partName[f].toLowerCase()).join(", ")} from the studio`, onStep: (t) => status(t + "…") });
        base = texts(doc); past.length = 0; watch(sha);
        ids = (await gh.version(sha)).ids;
        break;
      } catch (e) { if (!e.clash || go > 2) throw e; await settle(await gh.load()); }
    }
    toast("Published. The website updates in about 2 minutes.");
  } catch (e) { toast(e.status === 401 ? "GitHub no longer accepts your key. Lock the studio and set up a new one. Your changes are kept." : e.message); }
  busy = false; document.body.classList.remove("busy"); save(); draw(true);
});
let watching = 0;
function watch(sha) {
  const me = ++watching; live = "working"; let n = 0;
  const look = async () => {
    if (me !== watching) return;
    const now = await gh.progress(sha).catch(() => "working");
    if (now !== "working") { live = now; if (!busy) status(); return toast(now === "live" ? "Your changes are live. Refresh the website to see them." : "The update didn’t go through. Your website still shows the version before it."); }
    if (++n < 60) setTimeout(look, 10000); else { live = null; status(); }
  };
  setTimeout(look, 20000);
}

/* ---------- messages ---------- */
let tt = 0;
function toast(text, canUndo) {
  $("toast").replaceChildren(el("span", {}, text), ...(canUndo ? [el("button", { type: "button", onclick: undo }, "Undo")] : []));
  $("toast").hidden = false; clearTimeout(tt); tt = setTimeout(hideToast, 7000);
}
const hideToast = () => { $("toast").hidden = true; };
function ask(title, text, yes, no = "Cancel") {
  return new Promise((ok) => {
    const d = $("ask"); d.returnValue = "";
    d.replaceChildren(el("h2", {}, title), el("p", {}, text), el("div", { class: "row" }, el("button", { type: "button", class: "btn quiet", onclick: () => d.close("no") }, no), el("button", { type: "button", class: "btn main", onclick: () => d.close("yes") }, yes)));
    d.onclose = () => ok(d.returnValue === "yes"); d.showModal();
  });
}

/* ---------- signing in ---------- */
const keyLink = `https://github.com/settings/personal-access-tokens/new?${new URLSearchParams({ name: "crentive studio", description: "Lets the studio publish to the crentive website", target_name: gh.OWNER, expires_in: "366", contents: "write" })}`;
function gate(note) {
  const first = !gh.hasKey();
  $("app").hidden = true; $("gate").hidden = false;
  const err = el("p", { class: "err", role: "alert" }), b = el("button", { class: "btn main big" }, first ? "Set up and open" : "Open the studio");
  const k = el("input", { id: "k", type: "password", autocomplete: "off", spellcheck: "false", placeholder: "github_pat_…" });
  const p = el("input", { id: "p", type: "password", autocomplete: first ? "new-password" : "current-password" });
  const form = el("form", { class: "card", novalidate: true }, el("img", { src: "../brand/crentive-logo.svg", alt: "crentive", height: 30 }), el("h1", {}, "Studio"), note ? el("p", { class: "note" }, note) : null,
    ...(first ? [el("p", { class: "soft" }, "Set up this device once. After that you only need your password."),
      el("ol", { class: "steps" }, el("li", {}, el("a", { href: keyLink, target: "_blank", rel: "noopener" }, "Open GitHub’s key page"), " and sign in. The name and permission are already filled in."),
        el("li", {}, "Under ", el("b", {}, "Repository access"), ", choose ", el("b", {}, "Only select repositories"), ", then ", el("b", {}, gh.REPO), "."), el("li", {}, "Press ", el("b", {}, "Generate token"), ", copy the key and paste it here.")),
      el("div", { class: "field" }, el("label", { for: "k" }, "Key from GitHub"), k), el("div", { class: "field" }, el("label", { for: "p" }, "Choose a password for this device"), p, el("small", {}, "At least 8 characters. Use a different one from your GitHub password."))]
      : [el("input", { type: "text", autocomplete: "username", value: gh.OWNER, hidden: true }), el("div", { class: "field" }, el("label", { for: "p" }, "Password"), p)]),
    err, b, first ? null : el("button", { type: "button", class: "link", onclick: () => { gh.forget(); gate("Make a new key and choose a new password. Your unpublished changes are still here."); } }, "Forgot it, or need a new key?"));
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); err.textContent = "";
    if (first && !k.value.trim()) { err.textContent = "Paste the key from GitHub first."; return k.focus(); }
    if (first ? p.value.length < 8 : !p.value) { err.textContent = first ? "Choose a password with at least 8 characters." : "Type your password."; return p.focus(); }
    b.disabled = true; b.textContent = "Checking…";
    try { await (first ? gh.setUp(k.value.trim(), p.value) : gh.unlock(p.value)); await begin(); }
    catch (x) {
      if (x.status === 401 && !first) { gh.forget(); return gate("Your GitHub key has expired or was deleted. Make a new one to carry on. Your unpublished changes are still here."); }
      err.textContent = x.message; b.disabled = false; b.textContent = first ? "Set up and open" : "Open the studio";
    }
  });
  $("gate").replaceChildren(form); (first ? k : p).focus();
}
async function begin() {
  const now = await gh.load();
  const draft = await inDb("readonly", (s) => s.get("now")).catch(() => null);
  doc = now.doc; ids = now.ids; base = texts(now.doc);
  if (draft) {
    doc = draft.doc; ids = draft.ids; base = draft.base; blobs = new Map(draft.blobs); old = new Map(draft.old);
    for (const f of gh.FILES) if (!(f in doc)) { doc[f] = structuredClone(now.doc[f]); ids[f] = now.ids[f]; base[f] = gh.write(now.doc[f]); }
    if (gh.FILES.some((f) => now.ids[f] !== ids[f])) await settle(structuredClone(now));
    doc = fill(doc, now.doc);
  }
  $("gate").hidden = true; $("gate").replaceChildren(); $("app").hidden = false; draw();
  if (draft) { save(); toast("Your unpublished changes are back."); }
}
gate();
