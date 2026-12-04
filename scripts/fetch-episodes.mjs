/**
 * Dhvani Samvad: reads the YouTube playlist's public feed (no API key) and
 * writes the episodes to src/content/samvad.generated.json, newest first.
 * Runs before `dev` and `build`. If YouTube can't be reached, the last saved
 * episodes are kept, so a build never breaks or empties the section.
 *
 * The same parsing runs live on the hosted site in public/api/dhvani-samvad.php.
 */
import fs from "node:fs/promises";
import path from "node:path";

const PLAYLIST = "PLvODmabx8qbfRAs6DWOHPFNkbO7kKlAcs";
const FEED = `https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLIST}`;
const OUT = path.join(process.cwd(), "src", "content", "samvad.generated.json");

const decode = (s = "") =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'");
const tag = (xml, name) => decode((xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) || [])[1] || "").trim();

try {
  const res = await fetch(FEED, { headers: { "user-agent": "Mozilla/5.0 (portfolio build)" }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => ({
      id: tag(e, "yt:videoId"),
      title: tag(e, "title"),
      published: tag(e, "published"),
      description: tag(e, "media:description"),
    }))
    .filter((i) => i.id)
    .sort((a, b) => b.published.localeCompare(a.published));
  if (!items.length) throw new Error("feed had no episodes");
  const data = {
    playlist: `https://www.youtube.com/playlist?list=${PLAYLIST}`,
    fetchedAt: new Date().toISOString(),
    items,
  };
  await fs.writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  console.log(`samvad: ${items.length} episode(s), latest "${items[0].title.slice(0, 60)}…"`);
} catch (err) {
  try {
    await fs.access(OUT);
    console.warn(`samvad: could not reach YouTube (${err.message}); keeping saved episodes`);
  } catch {
    await fs.writeFile(OUT, JSON.stringify({ playlist: `https://www.youtube.com/playlist?list=${PLAYLIST}`, fetchedAt: null, items: [] }, null, 2) + "\n");
    console.warn(`samvad: could not reach YouTube (${err.message}); no saved episodes yet`);
  }
}
