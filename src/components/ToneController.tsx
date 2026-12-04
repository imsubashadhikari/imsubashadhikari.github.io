"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * One continuous composition: instead of hard-edged blocks, the whole page's
 * colours travel between tones as each [data-tone] section takes the stage.
 */
export const TONES = {
  // calm, warm light tones carry most of the page
  ivory: { "--bg": "#f4ede3", "--fg": "#3b2220", "--muted": "rgba(59,34,32,0.62)", "--accent": "#8c3b33", "--line": "rgba(140,59,51,0.2)" },
  sand: { "--bg": "#ece2d4", "--fg": "#3b2220", "--muted": "rgba(59,34,32,0.62)", "--accent": "#8c3b33", "--line": "rgba(140,59,51,0.22)" },
  parchment: { "--bg": "#f1e7d6", "--fg": "#3b2220", "--muted": "rgba(59,34,32,0.64)", "--accent": "#8c3b33", "--line": "rgba(140,59,51,0.24)" },
  // soft, dusty maroon for the quieter, darker moments
  maroon: { "--bg": "#4b2624", "--fg": "#f2e9dc", "--muted": "rgba(242,233,220,0.66)", "--accent": "#d2ab7c", "--line": "rgba(210,171,124,0.24)" },
  deep: { "--bg": "#3a1d1c", "--fg": "#f2e9dc", "--muted": "rgba(242,233,220,0.62)", "--accent": "#d2ab7c", "--line": "rgba(210,171,124,0.22)" },
} as const;

export type Tone = keyof typeof TONES;

export default function ToneController() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = (tone: Tone) => {
      if (root.dataset.tone === tone) return;
      root.dataset.tone = tone;
      gsap.to(root, { ...TONES[tone], duration: reduce ? 0 : 1.1, ease: "power2.out", overwrite: "auto" });
    };

    const triggers = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]")).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && apply(el.dataset.tone as Tone),
      }),
    );
    // After any re-measure (fonts, resizes, accordions) make sure the colours
    // match the section actually on screen.
    const sync = () => {
      const active = triggers.filter((t) => t.isActive).pop();
      if (active) apply((active.trigger as HTMLElement).dataset.tone as Tone);
    };
    ScrollTrigger.addEventListener("refresh", sync);
    return () => {
      ScrollTrigger.removeEventListener("refresh", sync);
      triggers.forEach((t) => t.kill());
    };
  }, []);
  return null;
}
