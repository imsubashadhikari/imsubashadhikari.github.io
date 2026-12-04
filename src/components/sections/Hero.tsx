"use client";

import { useRef } from "react";
import { RevealText } from "../Reveal";
import Photo from "../Photo";
import VibratingString from "../VibratingString";
import { media, altFor } from "@/content/media";
import { gsap, onIntroDone, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const portrait = media.portrait ?? media.portraitTanpura;

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let off = () => {};
    const ctx = gsap.context(() => {
      gsap.set("[data-hero-fade]", { opacity: 0, y: 20 });
      gsap.set("[data-hero-art]", { clipPath: "inset(100% 0% 0% 0%)" });
      off = onIntroDone(() => {
        gsap.to("[data-hero-art]", { clipPath: "inset(0% 0% 0% 0%)", duration: 2, ease: "expo.inOut" });
        gsap.to("[data-hero-fade]", { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", stagger: 0.12, delay: 0.6 });
      });
      // typography changes scale and position as you leave
      gsap.to("[data-hero-title]", {
        yPercent: -18, scale: 0.92, opacity: 0.15, transformOrigin: "0% 0%", ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-art-inner]", {
        yPercent: 14, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => { off(); ctx.revert(); };
  }, []);

  return (
    <section ref={ref} id="top" data-tone="ivory" className="relative min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="relative mx-auto grid min-h-[100svh] grid-cols-1 items-end gap-10 px-[var(--gutter)] pb-28 pt-32 md:grid-cols-12 md:pb-24">
        <div data-hero-title className="relative z-10 md:col-span-8">
          <h1 id="hero-title" data-hero-fade className="eyebrow mb-8 !text-[0.75rem] !tracking-[0.36em]">
            Subash Adhikari
            <span className="sr-only">: Dhrupad vocal music, raga, meditation and intentional living</span>
          </h1>
          <RevealText
            as="p"
            onLoad
            stagger={0.08}
            className="display text-[clamp(3.2rem,10.5vw,11rem)]"
            text={"Sound,\nsilence\nand everything\nin between."}
          />
          <p data-hero-fade className="prose-serif mt-10 max-w-md italic text-[var(--muted)]">
            Learning Dhrupad, sitting with ragas, training the body and the mind, and looking for a quieter, more intentional way to live.
          </p>
        </div>

        <div data-hero-art className="relative md:col-span-4 md:self-center">
          <div data-hero-art-inner className="relative mx-auto aspect-[3/4] w-[70%] max-w-sm md:w-full">
            {portrait ? (
              // presented as a mounted print: ivory mat, fine gold rule, the photograph set into it
              <div className="relative h-full w-full bg-[#fbf8f2] p-[7%] shadow-[0_50px_90px_-40px_rgba(59,34,32,0.45)]">
                <div aria-hidden className="pointer-events-none absolute inset-[3%] border border-[#c39a6b]/50" />
                <Photo
                  media={portrait}
                  alt={altFor(media.portrait ? "portrait" : "portraitTanpura")}
                  priority
                  sizes="(min-width: 768px) 30vw, 70vw"
                  className="h-full w-full !bg-none"
                  style={{ backgroundColor: "#fbf8f2" }}
                  imgClassName="mix-blend-multiply"
                />
                <p className="deva absolute bottom-[1.2%] left-0 right-0 text-center text-[0.7rem] tracking-[0.3em] text-[#8c3b33]">रियाज़</p>
              </div>
            ) : (
              media.tanpura && <Photo media={media.tanpura} alt={altFor("tanpura")} priority sizes="(min-width: 768px) 30vw, 70vw" className="h-full w-full" />
            )}
          </div>
        </div>
      </div>

      <VibratingString className="absolute inset-x-0 bottom-16 h-14" idle={0.5} />
      <a href="#sur" data-hero-fade className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.6rem] uppercase tracking-[0.4em] text-[var(--muted)] hover:text-[var(--accent)]">
        Listen further ↓
      </a>
    </section>
  );
}
