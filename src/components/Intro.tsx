"use client";

import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import { media, altFor } from "@/content/media";
import { mantras } from "@/content/about";
import Particles from "./Particles";
import VibratingString, { pluckStrings } from "./VibratingString";
import { site, swaras } from "@/content/site";
import { drone } from "@/lib/drone";
import { getLenis } from "@/lib/gsap";

const KEY = "sa-intro-seen";
const EASE = [0.76, 0, 0.24, 1] as const;
const portrait = media.welcome ?? media.portrait;
// frame the portrait from the waist up, face in the upper part of the arch
// always a gentle zoom towards the face; more for photos where the face is small
const portraitZoom = portrait?.focus?.face ? Math.min(2.2, Math.max(1.25, 0.11 / portrait.focus.face)) : 1.25;

/** Entering always begins at the very top of the site, never mid-page. */
function toTop() {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  getLenis()?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

/**
 * The opening sequence. Short by design: the swara loader completes in about
 * a second and a half, then the visitor chooses to enter (with or without the drone).
 * Shown once per browser session; hidden without JavaScript.
 */
export default function Intro() {
  const [open, setOpen] = useState(true);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);
  // whether the opening was actually shown this visit (not skipped for a returning visitor)
  const shown = useRef(false);

  const finish = useCallback((withSound: boolean) => {
    toTop();
    if (withSound) drone.play();
    pluckStrings(1.2);
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setOpen(false);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute("data-intro-seen")) {
      setOpen(false);
      (window as unknown as { __introDone?: boolean }).__introDone = true;
      return;
    }
    shown.current = true;
    root.classList.add("intro-open");
    const site = document.getElementById("site");
    site?.setAttribute("inert", "");
    getLenis()?.stop();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 200 : 1500;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setProgress(k);
      if (k < 1) raf = requestAnimationFrame(tick);
      else setReady(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (ready) enterRef.current?.focus({ preventScroll: true });
  }, [ready]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, finish]);

  const onExited = () => {
    if (shown.current) toTop();
    const root = document.documentElement;
    root.classList.remove("intro-open");
    document.getElementById("site")?.removeAttribute("inert");
    getLenis()?.start();
    (window as unknown as { __introDone?: boolean }).__introDone = true;
    window.dispatchEvent(new Event("intro:done"));
  };

  const lit = Math.floor(progress * swaras.length + 0.001);

  return (
    <AnimatePresence onExitComplete={onExited}>
      {open && (
        <m.div
          id="intro"
          role="dialog"
          aria-modal="true"
          aria-label={`Welcome to the portfolio of ${site.name}`}
          className="fixed inset-0 z-[100] overflow-hidden bg-[#3a1d1c] text-[#f2e9dc]"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 1.15, ease: EASE, delay: 0.25 } }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,#7a4a43_0%,#4b2624_50%,#2e1716_100%)]" />
          <Particles density={1.2} />

          {/* the string across the screen */}
          <VibratingString className="absolute left-0 right-0 top-[58%] h-16 md:top-1/2" idle={3.5} />

          {/* Subash's portrait, in an arched frame, rising softly out of a warm glow */}
          {portrait && (
            <m.figure
              className="absolute right-1/2 top-[11%] h-[36svh] w-[min(56vw,260px)] translate-x-1/2 md:right-[8%] md:top-1/2 md:h-[76vh] md:max-h-[820px] md:w-[min(30vw,520px)] md:translate-x-0 md:-translate-y-1/2"
              initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, transition: { duration: 0.8, ease: EASE } }}
              transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div aria-hidden className="absolute inset-[-18%] bg-[radial-gradient(closest-side,rgba(242,233,220,0.18),transparent)]" />
              <div className="relative h-full w-full overflow-hidden rounded-t-[999px] ring-1 ring-[#d2ab7c]/40">
                <Photo media={portrait} alt={altFor("welcome")} priority sizes="(min-width: 768px) 30vw, 64vw" zoom={portraitZoom} className="h-full w-full" />
                {/* fade the lower edge into the page */}
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#3a1d1c] to-transparent" />
              </div>
            </m.figure>
          )}

          <div className="relative flex h-full flex-col justify-end gap-8 px-[var(--gutter)] py-8 md:justify-between md:gap-0 md:py-12">
            <p className="mb-auto font-serif text-lg tracking-[0.22em] text-[#f2e9dc]/90 md:mb-0 md:text-xl">SUBASH ADHIKARI</p>

            <div className="max-w-3xl">
              <m.p
                className="eyebrow mb-5 !text-[#d2ab7c]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
                transition={{ duration: 1.2, delay: 0.1 }}
              >
                Welcome to the portfolio of
              </m.p>
              <m.p
                className="display text-[clamp(2.4rem,8vw,7.5rem)] tracking-[0.06em]"
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, transition: { duration: 0.6, ease: EASE } }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              >
                SUBASH
                <br />
                ADHIKARI
              </m.p>
              <m.p
                lang="sa"
                className="deva mt-5 text-xl text-[#d2ab7c] md:text-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
                transition={{ duration: 1.6, delay: 1.1 }}
                title={`${mantras.aham.roman}: ${mantras.aham.gloss}`}
              >
                {mantras.aham.deva}
              </m.p>
            </div>

            <div className="grid items-end gap-6 md:grid-cols-[1fr_auto_1fr]">
              {/* loader: seven swaras light in turn, like notation being written */}
              <div aria-hidden className="order-2 flex items-end justify-center gap-4 md:order-1 md:justify-start md:gap-6">
                {swaras.map((s, i) => (
                  <div key={s.latin} className="flex flex-col items-center gap-2">
                    <span
                      className="deva text-base transition-all duration-500 md:text-2xl"
                      style={{ opacity: i < lit ? 1 : 0.18, color: i < lit ? "#e2c49c" : "#f2e9dc", transform: `translateY(${i < lit ? 0 : 4}px)` }}
                    >
                      {s.deva}
                    </span>
                    <span className="block h-1 w-1 rounded-full bg-[#c39a6b] transition-opacity duration-500" style={{ opacity: i < lit ? 1 : 0.2 }} />
                  </div>
                ))}
              </div>
              <span className="sr-only" role="status">{ready ? "Ready" : "Loading"}</span>

              {/* the doorway: a clear, centred way in, with rings of resonance */}
              <m.div
                className="order-1 flex flex-col items-center md:order-2"
                initial={{ opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  ref={enterRef}
                  type="button"
                  onClick={() => finish(false)}
                  data-cursor="Enter"
                  aria-label="Enter the website"
                  className="group relative flex h-28 w-28 items-center justify-center rounded-full border border-[#d2ab7c] bg-[#d2ab7c]/15 text-[#f2e9dc] shadow-[0_0_60px_-10px_rgba(210,171,124,0.45)] backdrop-blur-sm transition-colors duration-500 hover:bg-[#d2ab7c] hover:text-[#2e1716] md:h-40 md:w-40"
                >
                  <span aria-hidden className="enter-ring" />
                  <span aria-hidden className="enter-ring [animation-delay:1.2s]" />
                  <span className="flex flex-col items-center gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.4em] md:text-sm">Enter</span>
                    <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden className="transition-transform duration-500 group-hover:translate-y-1">
                      <path d="M7 1v15M1 10l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <p className="mt-4 text-[0.62rem] uppercase tracking-[0.35em] text-[#f2e9dc]/60">The site is inside</p>
                <button
                  type="button"
                  onClick={() => finish(true)}
                  data-cursor="Listen"
                  className="mt-2 font-serif text-base italic text-[#e2c49c]/80 transition-colors hover:text-[#e2c49c] md:text-lg"
                >
                  ♪ or enter with the tanpura
                </button>
              </m.div>
              <span className="order-3 hidden md:block" />
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
