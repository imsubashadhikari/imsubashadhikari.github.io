/**
 * Builds the social share image (public/og.jpg, 1200×630) from the opening
 * portrait, cropped around the detected face. Runs with the photo pipeline;
 * skipped on build servers where the image is already committed.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const manifest = JSON.parse(await fs.readFile(path.join(ROOT, "src/content/media.generated.json"), "utf8"));
const m = Object.values(manifest).find((x) => /opening-photo/i.test(x.source)) ?? Object.values(manifest).find((x) => /subash/i.test(x.source));
const out = path.join(ROOT, "public", "og.jpg");
if (!m) {
  console.log("og: no portrait found; keeping existing image");
  process.exit(0);
}
const srcFile = path.join(ROOT, "public", "media", `${m.id}-${m.widths.filter((w) => w <= 1600).at(-1)}.webp`);
try { await fs.access(srcFile); } catch { console.log("og: portrait not available here; keeping existing image"); process.exit(0); }

// portrait panel: 460×630, centred on the face, face in the upper third
const W = 460, H = 630;
const meta = await sharp(srcFile).metadata();
const zoom = Math.min(2.2, Math.max(1.25, 0.11 / (m.focus?.face || 0.11)));
const scale = Math.max(W / meta.width, H / meta.height) * zoom;
const sw = Math.round(meta.width * scale), sh = Math.round(meta.height * scale);
const fx = (m.focus?.x ?? 0.5) * sw, fy = (m.focus?.y ?? 0.4) * sh;
const left = Math.round(Math.min(Math.max(fx - W / 2, 0), sw - W));
const top = Math.round(Math.min(Math.max(fy - H * 0.32, 0), sh - H));
const portrait = await sharp(srcFile).resize(sw, sh).extract({ left, top, width: W, height: H }).toBuffer();

const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#3a1d1c"/><stop offset="1" stop-color="#4b2624"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <line x1="72" y1="430" x2="660" y2="430" stroke="#d2ab7c" stroke-opacity="0.5" stroke-width="1"/>
  <text x="72" y="118" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="6" fill="#d2ab7c">PORTFOLIO</text>
  <text x="68" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="92" letter-spacing="3" fill="#f2e9dc">SUBASH</text>
  <text x="68" y="350" font-family="Georgia, 'Times New Roman', serif" font-size="92" letter-spacing="3" fill="#f2e9dc">ADHIKARI</text>
  <text x="72" y="400" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="30" fill="#f2e9dc" fill-opacity="0.8">Dhrupad · Raga · Meditation · Nepal</text>
  <text x="72" y="490" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="34" fill="#d2ab7c">Less noise. More life.</text>
</svg>`);

await sharp(text)
  .composite([{ input: portrait, left: 1200 - W - 40, top: 0 }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out);
console.log("og: wrote public/og.jpg");
