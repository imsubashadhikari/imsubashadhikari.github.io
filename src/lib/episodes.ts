/**
 * Turns raw YouTube feed entries for Dhvani Samvad into what the page shows.
 * Everything displayed comes from the video's own title and description.
 */

export type FeedItem = { id: string; title: string; published: string; description: string };

export type Episode = {
  id: string;
  number?: number;
  title: string;
  subtitle?: string;
  summary: string;
  published: string;
  url: string;
};

const SERIES = /dhvani\s*sam(b|v)ad|ध्वनि\s*सं(वा|बा)द/i;

export function toEpisode(item: FeedItem): Episode {
  const num = item.title.match(/Ep\.?\s*(\d+)/i) ?? item.title.match(/#\s*(\d+)/) ?? item.description.match(/Ep\.?\s*(\d+)/i);
  // "Title | Subtitle | Ep. 5 | Dhvani Sambad" → keep the parts that aren't series labels
  const parts = item.title
    .split("|")
    .map((p) => p.trim())
    .filter((p) => p && !/^(Ep\.?\s*\d+|#\s*\d+)/i.test(p) && !SERIES.test(p) && !/Ep\.?\s*\d+\s*-/i.test(p));
  const [title = item.title, subtitle] = parts;

  // the first real paragraph of the description, cut at a sentence end
  const para =
    item.description
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s+/g, " ").trim())
      .find((p) => p.length > 40 && !/^[🎙️\s]*Dhvani\s*Samvad\s*Ep/i.test(p)) ?? "";
  let summary = para;
  if (summary.length > 300) {
    const cut = summary.slice(0, 300);
    const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "), cut.lastIndexOf("? "));
    summary = (end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "")) + (end > 120 ? "" : "…");
  }

  return {
    id: item.id,
    number: num ? Number(num[1]) : undefined,
    title,
    subtitle,
    summary,
    published: item.published,
    url: `https://www.youtube.com/watch?v=${item.id}`,
  };
}

export function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return iso.slice(0, 10);
  }
}
