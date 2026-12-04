"use client";

import { useState } from "react";
import { drone } from "@/lib/drone";

/**
 * A lightweight YouTube facade: only a poster image until clicked, then the
 * privacy-enhanced player. Saves ~1MB of script per embed on page load.
 * Uses the full-resolution thumbnail, falling back to the standard one.
 */
export default function YouTube({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  const [play, setPlay] = useState(false);
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  return (
    <div className={`relative aspect-video overflow-hidden bg-black ${className}`}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => { drone.stop(); setPlay(true); }}
          data-cursor="Play"
          className="group absolute inset-0 h-full w-full"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            onError={() => setPoster(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
            onLoad={(e) => {
              // YouTube serves a 120px grey placeholder when no full-size thumbnail exists
              if (e.currentTarget.naturalWidth <= 120) setPoster(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
            }}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full scale-[1.03] object-cover opacity-90 transition-all duration-1000 group-hover:scale-100 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f2e9dc]/80 bg-black/20 text-[#f2e9dc] backdrop-blur-sm transition-transform duration-700 group-hover:scale-110 md:h-20 md:w-20">
            <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden><path d="M2 1 L17 10 L2 19 Z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
