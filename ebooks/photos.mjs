/** Crops and colour-grades the ebook photographs. Sources: ebooks/photos/src (not committed). */
import sharp from "sharp";
import fs from "node:fs/promises";
const SRC = "ebooks/photos/src/", OUT = "ebooks/photos/out/";
const PAGE = 6 / 8.5;
/** Three-stop duotone in the site's colours, for photos whose blues and greens would fight the palette. */
const stops = [[0x2a, 0x13, 0x12], [0x9a, 0x5f, 0x4c], [0xf6, 0xee, 0xe3]];
async function duotone(img) {
  const { data, info } = await img.greyscale().normalise({ lower: 1, upper: 99 }).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = data[i * info.channels] / 255, k = v < 0.5 ? 0 : 1, t = v * 2 - k;
    for (let c = 0; c < 3; c++) out[i * 3 + c] = stops[k][c] + (stops[k + 1][c] - stops[k][c]) * t;
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
}
/** name: [file, centreX, top, height, ratio, duo] — fractions of the photo; width follows from ratio. */
const P = PAGE;
export const crops = {
  stand: ["p5", 0.435, 0, 1, P], lean: ["p6", 0.43, 0, 1, P], smile: ["p7", 0.43, 0, 1, P], warm: ["p8", 0.43, 0, 1, P],
  smile2: ["p9", 0.43, 0, 1, P], corner: ["p10", 0.43, 0, 1, P], profile: ["p11", 0.5, 0.075, 0.925, P],
  light: ["p12", 0.5, 0.075, 0.925, P], seated: ["p13", 0.5, 0.075, 0.925, P], mudra: ["p14", 0.555, 0, 1, P],
  crossed: ["p15", 0.52, 0.075, 0.925, P], facade: ["p16", 0.518, 0, 1, P], gaze: ["p17", 0.5, 0.075, 0.925, P],
  happy: ["p18", 0.5, 0.075, 0.925, P], up: ["p19", 0.52, 0.075, 0.925, P], think: ["p20", 0.55, 0.075, 0.925, P],
  think2: ["p21", 0.55, 0.075, 0.925, P],
  handsWide: ["p14", 0.555, 0.32, 0.68, 1.5], windowsWide: ["p10", 0.72, 0.28, 0.5, 1.5], roofWide: ["p13", 0.5, 0.075, 0.38, 1.5],
  windows: ["p10", 0.8, 0, 1, P],
  morning: ["p8", 0.37, 0.14, 0.66, 356 / 466],
  tree: ["IMG_1121", 0, 0.21, 0.77, P, 1], rail: ["IMG_1125", 0.5, 0, 1, P, 1], sit: ["IMG_1126", 0.5, 0, 1, P, 1],
  sky: ["IMG_1127", 0.5, 0, 1, P, 1], drum: ["IMG_1130", 0.5, 0, 1, P, 1], drum2: ["IMG_1131", 0.5, 0, 1, P, 1],
  gate: ["IMG_1132", 0.5, 0, 1, P, 1], gate2: ["IMG_1133", 0.5, 0, 1, P, 1], white: ["IMG_9868", 0.5, 0, 1, P, 1],
  white2: ["IMG_9874", 0.5, 0, 1, P, 1], valley: ["IMG_9872", 0.55, 0, 1, P, 1], valleyWide: ["IMG_9872", 0.5, 0, 1, 1.5, 1],
  garden: ["IMG_9877", 0.5, 0, 1, P, 1], garden2: ["IMG_9878", 0.5, 0, 1, P, 1],
  skyWide: ["IMG_1127", 0.5, 0, 0.42, 1.5, 1],
  singing: ["opening-photo", 0.5, 0, 1, P], guru: ["pt-bishnu-acharya", 0.5, 0, 1, P],
};
await fs.mkdir(OUT, { recursive: true });
await Promise.all(Object.entries(crops).map(async ([name, [file, cx, top, h, ratio, duo]]) => {
  const buf = await sharp(`${SRC}${file}.jpg`).rotate().toBuffer();
  const { width: W, height: H } = await sharp(buf).metadata();
  let ch = h * H, cw = ch * ratio;
  if (cw > W) { cw = W; ch = cw / ratio; }
  const left = Math.max(0, Math.min(W - cw, cx * W - cw / 2));
  let img = sharp(buf).extract({ left: Math.round(left), top: Math.round(top * H), width: Math.floor(cw), height: Math.min(Math.floor(ch), H - Math.round(top * H)) })
    .resize({ width: 1200, withoutEnlargement: true });
  img = duo ? await duotone(img) : img.modulate({ saturation: 0.82, brightness: 1.01 }).recomb([[1.02, 0, 0], [0, 0.995, 0], [0, 0, 0.94]]);
  const plain = await img.jpeg({ quality: 95 }).toBuffer();
  await sharp(plain).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}${name}.jpg`);
  if (ratio !== P) return;
  // the same photo with a maroon shade rising from below, for pages with words on them
  // (baked in, because WebKit's PDF output flattens CSS gradients)
  const m = await sharp(plain).metadata();
  const shade = Buffer.from(`<svg width="${m.width}" height="${m.height}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".34" stop-color="#2a1312" stop-opacity=".06"/><stop offset=".6" stop-color="#2a1312" stop-opacity=".58"/><stop offset=".7" stop-color="#2a1312" stop-opacity=".8"/><stop offset=".85" stop-color="#2a1312" stop-opacity=".93"/><stop offset="1" stop-color="#2a1312" stop-opacity=".97"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  await sharp(plain).composite([{ input: shade }]).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}${name}-v.jpg`);
}));
for (const n of [1, 2, 3]) {
  // transparent cut-out of the tanpura: near-white becomes clear, from the site's own processed versions
  const f = `public/media/tanpura${n}-${[0, 412, 281, 306][n]}.webp`;
  await sharp(f).png({ palette: true, quality: 90 }).toFile(`${OUT}tanpura${n}.png`).catch(() => console.warn("missing", f));
}
