"use client";

import { Fragment, useRef } from "react";
import Figure from "../Figure";
import { Reveal, RevealText } from "../Reveal";
import { media } from "@/content/media";
import { beyond } from "@/content/reflections";
import { gsap, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * Pairs held in tension: as you scroll, the two words of each pair drift apart
 * and back together, with a thin string drawn between them.
 */
export default function Beyond() {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      el.querySelectorAll<HTMLElement>("[data-pair]").forEach((row) => {
        const st = { trigger: row, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(row.querySelector("[data-a]"), { xPercent: -4, }, { xPercent: 8, ease: "none", scrollTrigger: st });
        gsap.fromTo(row.querySelector("[data-b]"), { xPercent: 12 }, { xPercent: -2, ease: "none", scrollTrigger: st });
        gsap.fromTo(row.querySelector("[data-tie]"), { scaleX: 0 }, { scaleX: 1, ease: "power2.out", duration: 1.6, scrollTrigger: { trigger: row, start: "top 75%", once: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="beyond" data-tone="ivory" aria-labelledby="beyond-title" className="relative overflow-hidden px-[var(--gutter)] py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-8">{beyond.eyebrow}</p>
        <RevealText id="beyond-title" text={beyond.title} className="display text-[clamp(3rem,9vw,9rem)]" />
        <Reveal as="p" className="prose-serif mt-10 max-w-xl italic text-[var(--muted)]">{beyond.lede}</Reveal>

        <ol className="mt-24 md:mt-40">
          {beyond.reflections.map((r, i) => (
            <Fragment key={r.pair.join()}>
            {i === 3 && media.interlude && (
              <li aria-hidden className="flex justify-center py-12 md:py-24">
                <Figure slot="interlude" ratio="4/5" depth={0.15} sizes="(min-width: 768px) 32rem, 90vw" className="w-full max-w-md" />
              </li>
            )}
            <li data-pair className="grid gap-10 border-t border-[var(--line)] py-14 md:grid-cols-12 md:py-24">
              <div className="md:col-span-7" aria-label={`${r.pair[0]} and ${r.pair[1]}`}>
                <span className="eyebrow !text-[0.6rem]">{String(i + 1).padStart(2, "0")}</span>
                <p aria-hidden className="display mt-4 text-[clamp(2.6rem,6.5vw,6.5rem)]">
                  <span data-a className="block will-change-transform">{r.pair[0]}</span>
                  <span className="my-3 flex items-center gap-4 pl-[12%]">
                    <span data-tie className="block h-px w-full max-w-[14rem] origin-left bg-[var(--accent)]" />
                    <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-[var(--muted)]">and</span>
                  </span>
                  <span data-b className="block pl-[18%] italic text-[var(--accent)] will-change-transform">{r.pair[1]}</span>
                </p>
              </div>
              <Reveal className="md:col-span-5 md:self-end" stagger={0.15}>
                <p className="prose-serif">{r.body}</p>
                {r.question && <p className="mt-6 font-serif text-lg italic text-[var(--muted)]">{r.question}</p>}
              </Reveal>
            </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
