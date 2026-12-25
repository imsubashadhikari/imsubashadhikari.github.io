"use client";

import { useRef } from "react";
import Photo from "../Photo";
import VibratingString from "../VibratingString";
import { pluckStrings } from "../VibratingString";
import { media, altFor } from "@/content/media";
import { swaras } from "@/content/site";
import { sound } from "@/content/sound";
import { mantras } from "@/content/about";
import { gsap, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * The musical world. Pinned while you scroll: the tanpura (your photograph) rises into view,
 * a string extends across the screen, and the seven swaras arrive along it,
 * each leaving rings of resonance behind.
 */
export default function Sound() {
  const ref = useRef<HTMLElement>(null);
  const photo = media.tanpura;

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" },
      (c) => {
        const desktop = c.conditions?.desktop;
        if (!c.conditions?.motion) return;
        gsap.set("[data-swara]", { opacity: 0, y: 30 });
        gsap.set("[data-line]", { opacity: 0, y: 24 });
        gsap.set("[data-string]", { scaleX: 0 });
        gsap.set("[data-photo]", { clipPath: "inset(100% 0% 0% 0%)" });

        let lastLit = -1;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            // desktop: pinned stage; touch screens: plays out as the section scrolls past naturally
            start: desktop ? "top top" : "top 75%",
            end: desktop ? "+=260%" : "bottom 85%",
            pin: desktop ? "[data-stage]" : false,
            anticipatePin: 1,
            scrub: desktop ? 0.8 : 0.5,
            onUpdate: (self) => {
              const lit = Math.floor(((self.progress - 0.38) / 0.5) * swaras.length);
              if (lit !== lastLit && lit >= 0 && lit < swaras.length) {
                pluckStrings(0.5);
                el.querySelectorAll("[data-ring]")[lit]?.classList.add("ringing");
              }
              lastLit = lit;
            },
          },
        });
        tl.to("[data-photo]", { clipPath: "inset(0% 0% 0% 0%)", duration: 2.4, ease: "power2.inOut" }, 0)
          .to("[data-photo-inner]", { scale: 1, duration: 3 }, 0)
          .to("[data-string]", { scaleX: 1, duration: 1.6, ease: "power2.out" }, 2.2)
          .to("[data-line]", { opacity: 1, y: 0, duration: 0.6, stagger: 0.9 }, 0.6)
          .to("[data-swara]", { opacity: 1, y: 0, duration: 0.5, stagger: 0.55, ease: "power2.out" }, 3.4)
          .to(el.querySelector("[data-resonance]") ?? {}, { opacity: 1, duration: 1 }, 6.6)
          .to({}, { duration: 0.8 });
        return () => {
          el.querySelectorAll(".ringing").forEach((n) => n.classList.remove("ringing"));
          ScrollTrigger.refresh();
        };
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="sur" data-tone="sand" aria-labelledby="sur-title" className="relative">
      <div data-stage className="relative flex min-h-[100svh] flex-col overflow-hidden px-[var(--gutter)] pt-28 md:h-[100svh] md:pt-0">
        {/* the instrument */}
        <div className="pointer-events-none relative mx-auto h-[56svh] w-full md:absolute md:left-[8%] md:top-1/2 md:h-[88vh] md:w-[30vw] md:-translate-y-1/2">
          {photo && (
            <>
              {/* a soft pool of light behind the instrument */}
              <div aria-hidden className="absolute inset-[-12%] bg-[radial-gradient(closest-side,rgba(255,252,246,0.9),rgba(255,252,246,0.35)_55%,transparent)]" />
              <div data-photo className="absolute inset-0 overflow-hidden">
                <div data-photo-inner className="h-full w-full scale-105">
                  <Photo media={photo} alt={altFor("tanpura")} sizes="(min-width: 768px) 30vw, 90vw" className="h-full w-full drop-shadow-[0_30px_40px_rgba(59,34,32,0.25)]" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* words */}
        <div className="relative z-10 mt-8 md:ml-auto md:mt-[16vh] md:w-[46%]">
          <p className="eyebrow mb-6">{sound.eyebrow}</p>
          <p className="mb-8">
            <span lang="sa" className="deva block text-[clamp(1.6rem,2.6vw,2.4rem)] text-[var(--accent)]">{mantras.nada.deva}</span>
            <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)]">{mantras.nada.gloss}</span>
          </p>
          <h2 id="sur-title" className="display text-[clamp(2.2rem,4.6vw,4.6rem)]">{sound.title}</h2>
          <div className="prose-serif mt-8 space-y-2 text-[var(--muted)]">
            {sound.lines.map((l) => (
              <p data-line key={l}>{l}</p>
            ))}
          </div>
        </div>

        {/* the string and the swaras */}
        <div className="relative z-10 mb-10 mt-12 md:absolute md:inset-x-0 md:bottom-[14vh] md:mb-0 md:mt-0">
          <div data-string className="absolute left-0 right-0 top-1/2 h-12 -translate-y-1/2 origin-left">
            <VibratingString className="h-full" idle={3} />
          </div>
          <ol aria-label="The seven swaras" className="relative flex justify-between px-[4%] md:ml-[38%] md:mr-[var(--gutter)]">
            {swaras.map((s) => (
              <li key={s.latin} data-swara className="relative flex flex-col items-center">
                <span data-ring aria-hidden className="resonance absolute left-1/2 top-1/2 h-0 w-0">
                  <i /><i /><i />
                </span>
                <span className="deva relative bg-[var(--bg)] px-1 text-[clamp(1.6rem,3.4vw,3.2rem)] leading-none text-[var(--fg)]">{s.deva}</span>
                <span className="mt-3 text-[0.6rem] uppercase tracking-[0.3em] text-[var(--muted)]">{s.latin}</span>
              </li>
            ))}
          </ol>
        </div>

        {sound.resonance && (          <p data-resonance className="relative z-10 mb-16 max-w-md font-serif text-lg italic text-[var(--muted)] opacity-100 md:absolute md:bottom-[3vh] md:right-[var(--gutter)] md:mb-0 md:opacity-0">
          {sound.resonance}
        </p>
        )}
      </div>
    </section>
  );
}
