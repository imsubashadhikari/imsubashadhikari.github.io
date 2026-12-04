/**
 * Image pipeline. Reads every photo in /Resources, writes responsive AVIF + WebP
 * versions to /public/media, and a manifest (sizes, aspect ratio, tiny blur
 * placeholder, dominant colour) to src/content/media.generated.json.
 *
 * Runs automatically before `dev` and `build`. Only changed files are re-encoded.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "Resources");
const OUT = path.join(ROOT, "public", "media");
const MANIFEST = path.join(ROOT, "src", "content", "media.generated.json");
const WIDTHS = [480, 960, 1600, 2400];
const EXT = /\.(jpe?g|png|webp|avif|heic|heif|tiff?|dng|cr2|cr3|nef|arw|raf|orf|rw2)$/i;
const RAW = /\.(dng|cr2|cr3|nef|arw|raf|orf|rw2|heic|heif)$/i;
const CACHE = path.join(ROOT, "node_modules", ".cache", "resources");

/**
 * RAW/HEIC files: sharp only sees their tiny embedded preview, so on macOS
 * they are developed to a full-size JPEG with the built-in `sips` first.
 */
async function readable(file, mtime) {
  if (!RAW.test(file)) return file;
  const out = path.join(CACHE, path.basename(file) + ".jpg");
  try { if ((await fs.stat(out)).mtimeMs >= mtime) return out; } catch {}
  await fs.mkdir(CACHE, { recursive: true });
  const { execFileSync } = await import("node:child_process");
  try {
    execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "92", file, "--out", out], { stdio: "ignore" });
    return out;
  } catch {
    console.warn(`  ! could not develop ${path.basename(file)} (needs macOS sips); using its embedded preview`);
    return file;
  }
}

const slug = (s) =>
  s.toLowerCase().replace(/\.[^.]+$/, "").normalize("NFKD").replace(/[^\wऀ-ॿ]+/g, "-").replace(/^-+|-+$/g, "");

async function walk(dir) {
  const out = [];
  let entries = [];
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.test(e.name)) out.push(p);
  }
  return out;
}

/**
 * Studio shots on a plain white background (e.g. an instrument photo) get the
 * background removed so they sit naturally on any colour. Detects a near-white
 * border, then flood-fills inward from the edges only, so white inlay work
 * inside the subject is left untouched. Originals in /Resources are never changed.
 */
async function cutout(file) {
  // already transparent around the edges? use it as it is
  const meta = await sharp(file, { failOn: "none" }).metadata();
  if (meta.hasAlpha) {
    const a = await sharp(file, { failOn: "none" }).rotate().resize(64, 64, { fit: "fill" }).extractChannel(3).raw().toBuffer();
    let clear = 0;
    for (let i = 0; i < 64; i++) for (const [x, y] of [[i, 0], [i, 63], [0, i], [63, i]]) if (a[y * 64 + x] < 20) clear++;
    if (clear / 256 > 0.8) return sharp(file, { failOn: "none" }).rotate().trim({ threshold: 1 }).png().toBuffer();
  }
  const probe = await sharp(file, { failOn: "none" }).rotate().resize(64, 64, { fit: "fill" }).removeAlpha().raw().toBuffer();
  let white = 0, total = 0;
  for (let i = 0; i < 64; i++) for (const [x, y] of [[i, 0], [i, 63], [0, i], [63, i]]) {
    const k = (y * 64 + x) * 3, r = probe[k], g = probe[k + 1], b = probe[k + 2];
    total++;
    if (Math.min(r, g, b) > 232) white++;
  }
  if (white / total < 0.9) return null;

  const { data, info } = await sharp(file, { failOn: "none" }).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const near = (p) => {
    const k = p * 4, r = data[k], g = data[k + 1], b = data[k + 2];
    return Math.min(r, g, b) > 226 && Math.max(r, g, b) - Math.min(r, g, b) < 26;
  };
  const bg = new Uint8Array(w * h);
  const stack = [];
  const push = (p) => { if (!bg[p] && near(p)) { bg[p] = 1; stack.push(p); } };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  while (stack.length) {
    const p = stack.pop(), x = p % w, y = (p / w) | 0;
    if (x > 0) push(p - 1);
    if (x < w - 1) push(p + 1);
    if (y > 0) push(p - w);
    if (y < h - 1) push(p + w);
  }
  for (let p = 0; p < w * h; p++) {
    const k = p * 4;
    if (bg[p]) { data[k + 3] = 0; continue; }
    // soften the edge: pixels touching the background fade by how white they are
    const x = p % w, y = (p / w) | 0;
    const edge = (x > 0 && bg[p - 1]) || (x < w - 1 && bg[p + 1]) || (y > 0 && bg[p - w]) || (y < h - 1 && bg[p + w]);
    if (edge) {
      const m = Math.min(data[k], data[k + 1], data[k + 2]);
      data[k + 3] = Math.round(255 * Math.min(1, Math.max(0.35, (255 - m) / 60)));
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
}

// On a build server (GitHub Actions) the originals aren't uploaded: the
// optimised photos in public/media and the manifest are already committed.
try {
  await fs.access(SRC);
} catch {
  console.log("media: no /Resources folder here; using the committed optimised photos");
  process.exit(0);
}

const files = await walk(SRC);
await fs.mkdir(OUT, { recursive: true });
let old = {};
try { old = JSON.parse(await fs.readFile(MANIFEST, "utf8")); } catch {}

const manifest = {};
for (let file of files.sort()) {
  const rel = path.relative(SRC, file);
  const id = slug(rel.replace(/[\\/]/g, "-"));
  const stat = await fs.stat(file);
  const prev = old[id];
  if (prev && prev.mtime === stat.mtimeMs && prev.source === rel && prev.v === 2) {
    manifest[id] = prev;
    continue;
  }
  file = await readable(file, stat.mtimeMs);
  const cut = await cutout(file);
  const alpha = !!cut;
  if (cut) file = cut;
  const img = sharp(file, { failOn: "none" }).rotate();
  const meta = await img.metadata();
  const w0 = meta.autoOrient?.width ?? meta.width;
  const h0 = meta.autoOrient?.height ?? meta.height;
  const widths = WIDTHS.filter((w) => w < w0).concat(Math.min(w0, 2400)).filter((v, i, a) => a.indexOf(v) === i);
  for (const w of widths) {
    const base = sharp(file, { failOn: "none" }).rotate().resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 52, effort: 5 }).toFile(path.join(OUT, `${id}-${w}.avif`));
    await base.clone().webp({ quality: 74, effort: 5 }).toFile(path.join(OUT, `${id}-${w}.webp`));
  }
  const blur = await sharp(file, { failOn: "none" }).rotate().resize(16).webp({ quality: 40 }).toBuffer();
  const { dominant } = await sharp(file, { failOn: "none" }).flatten({ background: "#ffffff" }).stats();
  manifest[id] = {
    id,
    v: 2,
    source: rel,
    mtime: stat.mtimeMs,
    width: w0,
    height: h0,
    widths,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    color: `rgb(${dominant.r},${dominant.g},${dominant.b})`,
    ...(alpha && { alpha: true }),
  };
  console.log(`  ✓ ${rel} → ${widths.join(", ")}${alpha ? " (background removed)" : ""}`);
}

// Faces → focal point, so every crop keeps the face in frame (macOS Vision, on-device).
// Tries two sizes (small faces are found more reliably on smaller images), then
// falls back to the upper part of the most prominent person.
{
  const need = Object.values(manifest).filter((m) => !m.focus);
  if (need.length && process.platform === "darwin") {
    const { execFileSync } = await import("node:child_process");
    const variant = (m, max) => path.join(OUT, `${m.id}-${m.widths.filter((w) => w <= max).at(-1) ?? m.widths[0]}.webp`);
    const detect = (files) => {
      const out = execFileSync("swift", [path.join(ROOT, "scripts", "faces.swift"), ...files], { encoding: "utf8", maxBuffer: 1 << 24 });
      return Object.fromEntries(out.trim().split("\n").map((l) => { const r = JSON.parse(l); return [r.file, r]; }));
    };
    try {
      const big = detect(need.map((m) => variant(m, 1600)));
      const small = detect(need.map((m) => variant(m, 960)));
      for (const m of need) {
        const a = big[variant(m, 1600)] ?? { faces: [], people: [] };
        const b = small[variant(m, 960)] ?? { faces: [], people: [] };
        const faces = (a.faces.length >= b.faces.length ? a.faces : b.faces).slice().sort((p, q) => q.h - p.h);
        const people = [...a.people, ...b.people].sort((p, q) => q.w * q.h - p.w * p.h);
        if (faces.length) {
          // one clearly main face → that face; a group → the middle of everyone
          const main = faces.length === 1 || faces[0].h > faces[1].h * 1.5;
          const fx = main ? faces[0].x : faces.reduce((s, f) => s + f.x, 0) / faces.length;
          const fy = main ? faces[0].y : faces.reduce((s, f) => s + f.y, 0) / faces.length;
          m.focus = { x: +fx.toFixed(3), y: +fy.toFixed(3), face: main ? +faces[0].h.toFixed(3) : 0, by: "face" };
        } else if (people.length) {
          const p = people[0];
          m.focus = { x: +p.x.toFixed(3), y: +(p.y + p.h * 0.1).toFixed(3), face: +(p.h * 0.12).toFixed(3), by: "person" };
        } else {
          m.focus = { x: 0.5, y: 0.45, face: 0, by: "none" };
        }
      }
      console.log(`  ✓ focal points for ${need.length} photo(s)`);
    } catch {
      console.warn("  ! face detection unavailable; using centred crops");
    }
  }
}

// remove outputs for deleted sources, and sizes no longer produced
for (const f of await fs.readdir(OUT)) {
  const m = f.match(/^(.*)-(\d+)\.(avif|webp)$/);
  if (!m || !manifest[m[1]] || !manifest[m[1]].widths.includes(Number(m[2]))) await fs.unlink(path.join(OUT, f));
}
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`media: ${Object.keys(manifest).length} photo(s) from /Resources`);
