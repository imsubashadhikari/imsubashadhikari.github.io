"use client";

import { useEffect, useState } from "react";
import Figure from "../Figure";
import { Reveal, RevealText } from "../Reveal";
import YouTube from "../YouTube";
import generated from "@/content/samvad.generated.json";
import { samvad } from "@/content/episodes";
import { media } from "@/content/media";
import { toEpisode, formatDate, type Episode, type FeedItem } from "@/lib/episodes";
import { ScrollTrigger } from "@/lib/gsap";

/** How many of the newest episodes to show. */
const LATEST = 2;
/**
 * Live endpoint for hosts that run PHP (public/api/dhvani-samvad.php).
 * On GitHub Pages it's switched off (empty) and a scheduled rebuild keeps episodes fresh.
 */
const LIVE = process.env.NEXT_PUBLIC_EPISODES_ENDPOINT ?? "/api/dhvani-samvad.php";

const fromFeed = (items: FeedItem[]) => items.slice(0, LATEST).map(toEpisode);

/**
 * ध्वनि संवाद: the latest two episodes from the YouTube playlist.
 * Built into the page at build time, then refreshed live from the playlist on
 * each visit, so a new episode appears here as soon as it is published.
 */
export default function Samvad() {
  const [episodes, setEpisodes] = useState<Episode[]>(() => fromFeed(generated.items));

  useEffect(() => {
    if (!LIVE) return;
    let cancelled = false;
    fetch(LIVE, { headers: { accept: "application/json" } })
      .then((r) => (r.ok && r.headers.get("content-type")?.includes("json") ? r.json() : null))
      .then((data: { items?: FeedItem[] } | null) => {
        if (cancelled || !data?.items?.length) return;
        const live = fromFeed(data.items);
        setEpisodes((now) => {
          if (live.map((e) => e.id).join() === now.map((e) => e.id).join()) return now;
          requestAnimationFrame(() => ScrollTrigger.refresh());
          return live;
        });
      })
      .catch(() => {}); // offline or local preview: keep the built-in episodes
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="samvad" data-tone="deep" aria-labelledby="samvad-title" className="relative overflow-hidden px-[var(--gutter)] py-20 md:py-48">
      <div aria-hidden className="deva pointer-events-none absolute -right-[5vw] top-24 select-none text-[28vw] leading-none text-[var(--fg)]/[0.03]">संवाद</div>
      <div className="relative mx-auto max-w-7xl">
        <p className="eyebrow mb-8">{samvad.eyebrow}</p>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <RevealText id="samvad-title" text={samvad.title} className="display text-[clamp(3rem,9vw,8.5rem)]" />
            <p className="deva mt-3 text-3xl text-[var(--accent)]">{samvad.deva}</p>
          </div>
          <Reveal className="md:col-span-5 md:self-end">
            <p className="eyebrow !text-[var(--muted)]">{samvad.subtitle}</p>
            <p className="prose-serif mt-4 text-[var(--muted)]">{samvad.lede}</p>
          </Reveal>
        </div>

        {media.studio && (
          <Figure slot="studio" ratio="21/9" depth={0.15} caption="In the studio." className="mt-12 md:mt-20" sizes="(min-width: 1280px) 80rem, 100vw" />
        )}

        <div className="mt-14 flex items-end justify-between gap-6 border-t md:mt-24 border-[var(--line)] pt-8">
          <h3 className="eyebrow whitespace-nowrap !text-[var(--muted)]">Latest episodes</h3>
          <a
            href={generated.playlist}
            target="_blank"
            rel="noreferrer"
            data-cursor="Watch"
            className="group inline-flex items-center gap-4 whitespace-nowrap text-[0.7rem] uppercase tracking-[0.3em] hover:text-[var(--accent)]"
          >
            <span className="h-px w-8 bg-[var(--accent)] transition-all duration-700 group-hover:w-14" />
            All episodes ↗
          </a>
        </div>

        {episodes.length === 0 ? (
          <p className="prose-serif mt-12 max-w-xl italic text-[var(--muted)]">{samvad.emptyState}</p>
        ) : (
          <ol className="mt-10 grid gap-14 md:mt-14 md:grid-cols-2 md:gap-12">
            {episodes.map((ep, i) => (
              <li key={ep.id} className={i === 1 ? "md:mt-32" : ""}>
                <article aria-labelledby={`ep-${ep.id}`}>
                  <div className="flex items-end gap-5">
                    <span
                      aria-hidden
                      className="display text-[clamp(4rem,9vw,8rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_var(--accent)]"
                    >
                      {String(ep.number ?? "").padStart(2, "0")}
                    </span>
                    <span className="pb-2 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)]">
                      {i === 0 ? "Newest · " : ""}
                      <time dateTime={ep.published}>{formatDate(ep.published)}</time>
                    </span>
                  </div>
                  <YouTube id={ep.id} title={ep.title} className="mt-6 ring-1 ring-[var(--line)]" />
                  <h4 id={`ep-${ep.id}`} className="mt-7 font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] leading-snug">
                    {ep.number && <span className="sr-only">Episode {ep.number}: </span>}
                    <span className="deva-mix">{ep.title}</span>
                  </h4>
                  {ep.subtitle && <p className="deva-mix mt-2 text-lg italic text-[var(--accent)]">{ep.subtitle}</p>}
                  {ep.summary && <p className="deva-mix mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">{ep.summary}</p>}
                  <a
                    href={ep.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--fg)]/80 hover:text-[var(--accent)]"
                  >
                    Watch on YouTube ↗
                  </a>
                </article>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
