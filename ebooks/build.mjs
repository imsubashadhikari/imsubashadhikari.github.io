/**
 * Builds the four ebooks: `npm run ebooks`.
 * Words live in ebooks/1..4-*.mjs, page designs in ebooks/template.mjs, photos in ebooks/photos.mjs.
 * Prints with macOS WebKit (ebooks/print.swift), so it runs on a Mac only; the finished PDFs are committed.
 * Warns if the words on any page do not fit.
 */
import fs from "node:fs";
import path from "node:path";
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";
import { render } from "./template.mjs";
const run = promisify(execFile);
const TMP = "ebooks/.cache", OUT = "public/books";
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
execFileSync("xcrun", ["swiftc", "-O", "ebooks/print.swift", "-o", `${TMP}/print`], { stdio: ["ignore", "ignore", "inherit"] });
const books = await Promise.all(["1-prabhatam", "2-svarasadhana", "3-maunam", "4-shravanam"].map(async (f) => (await import(`./${f}.mjs`)).default));
const meta = await Promise.all(books.map(async (b) => {
  const { html, count } = render(b);
  const file = path.resolve(TMP, `${b.slug}.html`), pdf = path.resolve(OUT, `${b.slug}.pdf`);
  fs.writeFileSync(file, html);
  const { stdout } = await run(path.resolve(TMP, "print"), [file, pdf, process.cwd()], { timeout: 60000 });
  if (!stdout.includes("overflow=none unloadedFonts=0")) console.warn(`  ! ${b.slug}: ${stdout.trim()}`), (process.exitCode = 1);
  // the cover, for the website
  const png = path.resolve(TMP, `${b.slug}.png`);
  await run("sips", ["-s", "format", "png", "--resampleWidth", "900", pdf, "--out", png]);
  for (const w of [360, 720]) await sharp(png).resize(w).webp({ quality: 82 }).toFile(`${OUT}/${b.slug}-${w}.webp`);
  const mb = +(fs.statSync(pdf).size / 1e6).toFixed(1);
  console.log(`  ${b.slug}: ${count} pages, ${mb} MB`);
  return { slug: b.slug, pages: count, mb };
}));
fs.writeFileSync("src/content/books.generated.json", JSON.stringify(meta, null, 2) + "\n");
