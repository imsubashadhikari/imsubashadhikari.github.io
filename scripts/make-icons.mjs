/**
 * Builds the raster site icons from the vector icon (src/app/icon.svg, a
 * circular trace of Subash's own photo):
 *   src/app/favicon.ico   16/32/48 px (Google search results use /favicon.ico; 48 px multiple)
 *   src/app/apple-icon.png 180 px on the site's maroon, for iPhone home screens
 * Run with: npm run icons
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const svg = await fs.readFile(path.join(ROOT, "src/app/icon.svg"));
const png = (size) => sharp(svg, { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

// .ico container holding PNG images (supported by every current browser)
const sizes = [48, 32, 16]; // largest first: the page then labels it 48×48, which Google search prefers
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
await fs.writeFile(path.join(ROOT, "src/app/favicon.ico"), Buffer.concat([header, ...images]));

// apple-touch-icon: iOS masks its own corners, so give it a full square on maroon
const inner = await png(156);
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#3a1d1c" } })
  .composite([{ input: inner, left: 12, top: 12 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(ROOT, "src/app/apple-icon.png"));

console.log("icons: wrote favicon.ico (16/32/48) and apple-icon.png (180)");
