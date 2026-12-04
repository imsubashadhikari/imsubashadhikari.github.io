"use client";

import { useRef } from "react";
import Figure from "../Figure";
import Photo from "../Photo";
import { Reveal, RevealText } from "../Reveal";
import { manasukh } from "@/content/manasukh";
import { media, altFor } from "@/content/media";
import { gsap, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * Entering an institution: a doorway-shaped arch opens as you approach,
 * widening to reveal the room inside.
 */
export default function Manasukh() {
  const ref = useRef<HTMLElement>(null);
  const hero = media.classroom;
  // only plates that have a real photograph
  const plates = manasukh.plates.filter((p) => media[p.slot]);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-arch]",
        { clipPath: "inset(18% 32% 0% 32% round 50% 50% 0 0)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0% 0% 0 0)",
          ease: "none",
          scrollTrigger: { trigger: "[data-arch-wrap]", start: "top 80%", end: "center 45%", scrub: 0.6 },
        },
      );
      gsap.fromTo("[data-arch-inner]", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-arch-wrap]", start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="manasukh" data-tone="maroon" aria-labelledby="manasukh-title" className="relative px-[var(--gutter)] py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="eyebrow mb-8">{manasukh.eyebrow}</p>
          <Reveal className="mb-10 flex justify-center">
            <picture>
              <source type="image/webp" srcSet="/brand/manasukh-dhvani-256.webp" />
              <img
                src="/brand/manasukh-dhvani.png"
                alt="Manasukh Dhvani logo"
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 rounded-[18%] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] ring-1 ring-[#f2e9dc]/20 md:h-24 md:w-24"
              />
            </picture>
          </Reveal>
          <RevealText id="manasukh-title" text={manasukh.name} className="display text-[clamp(3rem,10vw,10rem)]" />
          <p className="deva mt-4 text-2xl text-[var(--accent)] md:text-3xl">{manasukh.deva}</p>
          <Reveal as="p" className="prose-serif mx-auto mt-10 max-w-2xl italic text-[var(--muted)]">{manasukh.opening}</Reveal>
        </div>

        {/* the doorway */}
        <div data-arch-wrap className="relative mx-auto mt-20 aspect-[4/5] w-full max-w-5xl md:aspect-[16/9]">
          <div data-arch className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 round 0)" }}>
            <div data-arch-inner className="h-full w-full">
              {hero ? (
                <Photo media={hero} alt={altFor("classroom")} sizes="(min-width: 1024px) 64rem, 100vw" className="h-full w-full" />
              ) : (
                // until classroom photos arrive: a lit doorway with the tanpura waiting inside
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_60%,#f7f1e7_0%,#ecdfcc_60%,#d9c6ad_100%)]">
                  {media.tanpuraRest && (
                    <Photo
                      media={media.tanpuraRest}
                      alt={altFor("tanpuraRest")}
                      sizes="(min-width: 1024px) 30rem, 70vw"
                      className="h-[78%] w-[70%] max-w-lg drop-shadow-[0_30px_40px_rgba(59,34,32,0.3)]"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-12 md:mt-32 md:grid-cols-12">
          <Reveal className="md:col-span-5" stagger={0.15}>
            <p className="eyebrow">Founded by</p>
            <p className="display mt-4 text-4xl md:text-5xl">
              {manasukh.founders[0]}
              <span className="block pl-10 italic text-[var(--accent)]">&amp; {manasukh.founders[1]}</span>
            </p>
          </Reveal>
          <Reveal className="prose-serif space-y-6 text-[var(--muted)] md:col-span-6 md:col-start-7" stagger={0.15}>
            {manasukh.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <Reveal as="ul" className="mt-24 grid border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {manasukh.pillars.map((p) => (
            <li key={p.title} className="border-b border-[var(--line)] py-10 sm:pr-8 lg:border-b-0 lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
              <p className="deva text-3xl text-[var(--accent)]">{p.deva}</p>
              <p className="mt-3 font-serif text-2xl">{p.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{p.text}</p>
            </li>
          ))}
        </Reveal>

        {plates.length > 0 && (
        <div className={`mt-24 grid gap-4 md:mt-32 md:gap-8 ${plates.length === 1 ? "mx-auto max-w-5xl" : "grid-cols-2 md:grid-cols-4"}`}>
          {plates.map((p, i) => (
            <Figure
              key={p.caption}
              slot={p.slot}
              caption={p.caption || undefined}
              ratio={plates.length === 1 ? "16/9" : "3/4"}
              depth={0.18}
              className={i % 2 ? "md:mt-24" : ""}
              sizes={plates.length === 1 ? "(min-width: 1024px) 64rem, 100vw" : "(min-width: 768px) 22vw, 45vw"}
            />
          ))}
        </div>
        )}

        <div className="mt-24 flex justify-center">
          <a
            href={manasukh.cta.href}
            target="_blank"
            rel="noreferrer"
            data-cursor="Visit"
            className="group flex items-center gap-5 text-[0.7rem] uppercase tracking-[0.35em]"
          >
            <span className="h-px w-12 bg-[var(--accent)] transition-all duration-700 group-hover:w-24" />
            {manasukh.cta.label}
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
