"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** useLayoutEffect on the client, useEffect on the server (no warning). */
export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type LenisLike = {
  scrollTo: (
    t: Element | number,
    o?: { offset?: number; duration?: number; immediate?: boolean; lock?: boolean; force?: boolean; easing?: (t: number) => number },
  ) => void;
  stop: () => void;
  start: () => void;
  velocity: number;
};

export function getLenis(): LenisLike | undefined {
  return (window as unknown as { __lenis?: LenisLike }).__lenis;
}

/**
 * The true page position of a section. A pinned section is position:fixed while
 * pinned, so its own box lies about where it lives; its pin-spacer does not.
 */
export function sectionTop(el: Element) {
  const anchor = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
  return Math.max(0, Math.round(anchor.getBoundingClientRect().top + window.scrollY));
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Smoothly scroll to a section, passing through every section between in
 * order. Speed scales with distance; user input can't knock it off course
 * midway (lock), so it always lands exactly at the section's start.
 */
export function scrollToTarget(target: string | Element, immediate = false) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  const y = sectionTop(el);
  const lenis = getLenis();
  if (lenis) {
    const distance = Math.abs(y - window.scrollY);
    const duration = Math.min(2.4, Math.max(0.9, distance / 2600));
    lenis.scrollTo(y, { duration, easing: easeInOut, lock: true, force: true, immediate });
  } else {
    window.scrollTo({ top: y, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
  }
  if (el instanceof HTMLElement) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}

/** Resolves when the opening sequence has finished (or immediately if skipped). */
export function onIntroDone(cb: () => void) {
  const w = window as unknown as { __introDone?: boolean };
  if (w.__introDone || document.documentElement.hasAttribute("data-intro-seen")) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("intro:done", h, { once: true });
  return () => window.removeEventListener("intro:done", h);
}
