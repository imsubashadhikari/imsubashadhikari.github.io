# Subash Adhikari: sound, silence and everything in between

Next.js 15 · TypeScript · Tailwind v4 · GSAP ScrollTrigger · Framer Motion (LazyMotion) · Lenis.
Exported as a static site: plain HTML/CSS/JS in `out/`, deployable to cPanel `public_html` or any static host.

```bash
npm install
npm run dev      # http://localhost:3000 (photos are processed first)
npm run build    # static site in ./out (~9 MB; unused photos are pruned)
```

### Deploy (cPanel)

1. `npm run build`
2. Upload everything **inside** `out/` to `public_html/` (File Manager → Upload, or zip `out/` and extract there).
3. Set `NEXT_PUBLIC_SITE_URL` before building if the domain is not `subashadhikari111.com.np`.

`npm run dev` uses its own `.next-dev/` folder, so building while the dev server runs is safe.

## Photos: only from `/Resources`

Drop photos (JPG, PNG, HEIC, or RAW `.dng`) into `Resources/`. On `dev`/`build`,
`scripts/process-images.mjs` makes AVIF + WebP sizes and blur placeholders in `public/media/`.

Slots are assigned in `src/content/media.ts`, either by name (`explicit`) or automatically when a
filename contains a keyword:

| Slot | Auto keywords | Where it appears |
|---|---|---|
| `tanpura` | tanpura | Sound sequence, journey "सुर" |
| `pakhawaj` | pakhawaj | Journey "पखावज", Manasukh plates |
| `guru` | guru, bishnu | Journey lineage |
| `classroom` / `baithak` | class, lesson / baithak, concert | Manasukh doorway & plates |
| `abin` | abin | Manasukh plates |

Slots without a photo show nothing (no stand-in drawings). Photos on a plain white background are cut out automatically.

## Dhvani Samvad episodes (automatic)

The podcast section always shows the **latest two episodes** of the YouTube playlist
`PLvODmabx8qbfRAs6DWOHPFNkbO7kKlAcs`. No API key needed.

- **At build time:** `scripts/fetch-episodes.mjs` saves the playlist to `src/content/samvad.generated.json`
  (also `npm run episodes`). If YouTube is unreachable the last saved list is kept.
- **Live:** `out/api/dhvani-samvad.php` runs on the host (any cPanel with PHP), reads the playlist
  feed with a 30-minute cache, and the page swaps in newer episodes on each visit. No rebuild needed.

## Words

All copy lives in `src/content/`. Podcast episodes: `episodes.ts`.
Entries marked `placeholder: true` show only in development and are hidden in production builds.
