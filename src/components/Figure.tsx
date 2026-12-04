"use client";

import { useRef } from "react";
import Photo from "./Photo";
import { media, altFor, type Slot } from "@/content/media";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

type Props = {
  slot: Slot;
  caption?: string;
  className?: string;
  sizes?: string;
  /** Aspect ratio of the frame, e.g. "4/5". */
  ratio?: string;
  /** A different ratio from the md breakpoint up (phones keep `ratio`). */
  ratioMd?: string;
  /** Parallax depth: 0 none, ~0.15 gentle. */
  depth?: number;
  position?: string;
  priority?: boolean;
  /** Zoom around the face, see Photo. */
  zoom?: number;
};

/**
 * A cinematic frame for a photograph from /Resources: revealed by a rising
 * mask, settling from a gentle zoom, drifting with a little parallax.
 * Cut-out photos (instruments) float freely without a frame.
 * Renders nothing when the slot has no photo, so no stand-in imagery is ever shown.
 */
export default function Figure({ slot, caption, className = "", sizes = "(min-width: 768px) 40vw, 90vw", ratio = "4/5", ratioMd, depth = 0.12, position, priority, zoom }: Props) {
  const ref = useRef<HTMLElement>(null);
  const m = media[slot];

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const frame = el.querySelector<HTMLElement>("[data-frame]");
    const inner = el.querySelector<HTMLElement>("[data-inner]");
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: "top 85%", once: true };
      if (m?.alpha) {
        gsap.fromTo(inner, { opacity: 0, y: 40, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.8, ease: "power3.out", scrollTrigger: st });
      } else {
        gsap.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: st });
        gsap.fromTo(inner, { scale: 1.25 }, { scale: 1.06, duration: 2.2, ease: "expo.out", scrollTrigger: st });
      }
      if (depth) {
        gsap.fromTo(inner, { yPercent: -depth * 30 }, {
          yPercent: depth * 30, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, [depth, m]);

  if (!m) return null;
  return (
    <figure ref={ref} className={className}>
      <div
        data-frame
        className="relative overflow-hidden [aspect-ratio:var(--r)] md:[aspect-ratio:var(--rmd)]"
        style={{ ["--r" as string]: ratio, ["--rmd" as string]: ratioMd ?? ratio }}
      >
        <div data-inner className={`absolute will-change-transform ${m.alpha ? "inset-0" : "inset-[-6%]"}`}>
          <Photo media={m} alt={altFor(slot)} sizes={sizes} className="h-full w-full" priority={priority} position={position} zoom={zoom} />
        </div>
        {!m.alpha && <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[var(--line)]" />}
      </div>
      {caption && (
        <figcaption className="mt-3 font-serif text-base italic text-[var(--muted)]">{caption}</figcaption>
      )}
    </figure>
  );
}
