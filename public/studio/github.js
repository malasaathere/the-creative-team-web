// Who may publish: GitHub decides. The studio can only write with a key made by the owner of the repository.
// The key stays on this device, locked with the owner's password, and is only ever sent to api.github.com.
export const OWNER = "malasaathere", REPO = "the-creative-team-web", BRANCH = "main";
export const DATA = "src/content/data/", FILES = ["site", "home", "services", "projects", "albums", "products", "people", "pages"];
const PUBLIC = "public", UPLOADS = "public/images/uploads/";
const API = "https://api.github.com", R = `/repos/${OWNER}/${REPO}`, STORE = "crentive-studio-key", ROUNDS = 600000;
let key = null;

export class GitHubError extends Error { constructor(status, message) { super(message); this.status = status; } }

async function call(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(API + path, { method, cache: "no-store", body: body ? JSON.stringify(body) : undefined,
      headers: { Authorization: "Bearer " + key, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" } });
  } catch { throw new GitHubError(0, "GitHub could not be reached. Check your internet connection and try again."); }
  if (!res.ok) {
    const info = await res.json().catch(() => ({}));
    throw new GitHubError(res.status, info.message || `GitHub answered ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

/* ---------- the key, locked with a password ---------- */
const b64 = (buf) => { let s = ""; new Uint8Array(buf).forEach((b) => { s += String.fromCharCode(b); }); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function lockFor(password, salt) {
  const raw = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ROUNDS }, raw, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
export const hasKey = () => { try { return !!localStorage.getItem(STORE); } catch { return false; } };
export const forget = () => { key = null; localStorage.removeItem(STORE); };

export async function unlock(password) {
  const s = JSON.parse(localStorage.getItem(STORE));
  let plain;
  try { plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(s.iv) }, await lockFor(password, unb64(s.salt)), unb64(s.data)); }
  catch { throw new Error("That password isn’t right. Try again."); }
  key = new TextDecoder().decode(plain);
  try { await checkOwner(); } catch (e) { key = null; throw e; }
}

export async function setUp(newKey, password) {
  key = newKey;
  try {
    await checkOwner();
    // Reading is not enough: check that this key may write here. An unused blob leaves no trace on the site.
    try { await call(R + "/git/blobs", { method: "POST", body: { content: "studio", encoding: "utf-8" } }); }
    catch (e) {
      if (e.status === 403 || e.status === 404) throw new Error(`This key can’t change the site yet. Make it again, choose only “${REPO}” under Repository access, and keep Contents on “Read and write”.`);
      throw e;
    }
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await lockFor(password, salt), new TextEncoder().encode(newKey));
    localStorage.setItem(STORE, JSON.stringify({ salt: b64(salt), iv: b64(iv), data: b64(data) }));
  } catch (e) { key = null; throw e; }
}

async function checkOwner() {
  let me;
  try { me = await call("/user"); }
  catch (e) { throw e.status === 401 ? new GitHubError(401, "GitHub doesn’t accept this key. It may have expired or been deleted.") : e; }
  if (me.login.toLowerCase() !== OWNER.toLowerCase()) throw new Error(`This key belongs to “${me.login}”. Only ${OWNER} can use this studio.`);
}

/* ---------- reading ---------- */
export const write = (value) => JSON.stringify(value, null, 2) + "\n";
const files = async (tree) => new Map((await call(`${R}/git/trees/${tree}?recursive=1`)).tree.filter((t) => t.type === "blob").map((t) => [t.path, t.sha]));
async function head() {
  const sha = (await call(`${R}/git/ref/heads/${BRANCH}`)).object.sha;
  return at(sha);
}
async function at(sha) {
  const tree = (await call(`${R}/git/commits/${sha}`)).tree.sha;
  return { sha, tree, files: await files(tree) };
}
const readBlob = async (sha) => new TextDecoder().decode(unb64((await call(`${R}/git/blobs/${sha}`)).content.replace(/\s/g, "")));

/** All the content of one version, with the id of every file so later changes can be told apart. */
async function contentOf(v) {
  const doc = {}, ids = {};
  await Promise.all(FILES.map(async (f) => {
    const id = v.files.get(`${DATA}${f}.json`);
    if (!id) return;                                // a part the studio didn't have yet
    ids[f] = id; doc[f] = JSON.parse(await readBlob(id));
  }));
  return { doc: Object.fromEntries(FILES.filter((f) => f in doc).map((f) => [f, doc[f]])), ids, files: v.files };
}
export const load = async () => contentOf(await head());
export const version = async (sha) => contentOf(await at(sha));
export const versions = async () => (await call(`${R}/commits?path=${DATA.slice(0, -1)}&sha=${BRANCH}&per_page=12`))
  .map((c) => ({ sha: c.sha, date: c.commit.author.date, message: c.commit.message.split("\n")[0] }));

/* ---------- publishing ---------- */
const toBase64 = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = () => no(r.error); r.readAsDataURL(blob); });

/**
 * Everything goes up as one commit, so the site gets all of it or none of it.
 * Only the changed content files and images/uploads/ are touched.
 */
export async function publish({ doc, ids, changed, blobs, used, old, message, onStep }) {
  for (let go = 0; ; go++) {
    const now = await head();
    const clash = changed.filter((f) => now.files.get(`${DATA}${f}.json`) !== ids[f]);
    if (clash.length) throw Object.assign(new Error("conflict"), { clash });
    const tree = [];
    const mine = [...used].filter((p) => (PUBLIC + p).startsWith(UPLOADS)).filter((p) => !now.files.has(PUBLIC + p));
    for (const [i, p] of mine.entries()) {
      onStep?.(`Sending picture ${i + 1} of ${mine.length}`);
      let sha = old.get(PUBLIC + p);               // a picture from an earlier version is still known to GitHub
      if (blobs.has(p)) sha = (await call(R + "/git/blobs", { method: "POST", body: { content: await toBase64(blobs.get(p)), encoding: "base64" } })).sha;
      if (!sha) throw new Error("A picture is missing from this device. Choose it again, then publish.");
      tree.push({ path: PUBLIC + p, mode: "100644", type: "blob", sha });
    }
    for (const p of now.files.keys()) if (p.startsWith(UPLOADS) && !used.has(p.slice(PUBLIC.length))) tree.push({ path: p, mode: "100644", type: "blob", sha: null });
    for (const f of changed) tree.push({ path: `${DATA}${f}.json`, mode: "100644", type: "blob", content: write(doc[f]) });
    onStep?.("Updating the site");
    const t = await call(R + "/git/trees", { method: "POST", body: { base_tree: now.tree, tree } });
    const c = await call(R + "/git/commits", { method: "POST", body: { message, tree: t.sha, parents: [now.sha] } });
    // If something else changed in the same moment, build on top of it instead of overwriting it.
    try { await call(`${R}/git/refs/heads/${BRANCH}`, { method: "PATCH", body: { sha: c.sha, force: false } }); return c.sha; }
    catch (e) { if (e.status !== 422 || go > 2) throw e; }
  }
}

/** "live", "failed" or "working" for a published version. */
export async function progress(sha) {
  const run = (await call(`${R}/actions/runs?head_sha=${sha}`)).workflow_runs.find((r) => r.name === "Deploy to GitHub Pages");
  return !run || run.status !== "completed" ? "working" : run.conclusion === "success" ? "live" : "failed";
}
