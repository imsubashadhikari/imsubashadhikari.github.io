"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger, scrollToTarget } from "@/lib/gsap";

/**
 * Lenis smooth scrolling synced to GSAP's ticker so ScrollTrigger stays exact.
 *
 * Tuned to follow the wheel/trackpad faithfully: a light interpolation (lerp)
 * instead of a long fixed-duration glide, so the page goes exactly where you
 * scroll, in order, and a fast flick never carries you past a section.
 * Touch screens keep native scrolling. Reduced motion: native scrolling only.
 */
export default function SmoothScroll() {
  useEffect(() => {
    // Always start a visit at the top (or at the linked section), never at a
    // position restored before pinned sections have been measured.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!location.hash) window.scrollTo(0, 0);

    // Mobile address bars resize the viewport while scrolling; don't re-measure
    // pinned sections for that, so nothing shifts under the reader's finger.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        syncTouch: false,
      });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (document.documentElement.classList.contains("intro-open")) lenis.stop();
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);

    // A link straight to a section (#samvad, …). Not while the opening is
    // showing: entering always starts from the top.
    const hashTarget =
      location.hash && !document.documentElement.classList.contains("intro-open") && document.documentElement.hasAttribute("data-intro-seen")
        ? document.querySelector(location.hash)
        : null;
    // Land right away (pinned sections are already measured)…
    if (hashTarget) scrollToTarget(hashTarget, true);

    // …then fonts arrive and change line lengths, which moves everything below.
    // Re-measure once they're in, and land on the linked section again so it
    // stays exactly where it should be.
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
      if (hashTarget) scrollToTarget(hashTarget, true);
    });

    return () => {
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return null;
}
