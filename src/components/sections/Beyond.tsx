"use client";

import Figure from "../Figure";
import { Reveal, RevealText } from "../Reveal";
import VibratingString from "../VibratingString";
import { media } from "@/content/media";
import { vibration } from "@/content/reflections";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Everything vibrates: the philosophy at the heart of the site, felt more than
 * read. The audible band trembles as a string; the evidence is folded away.
 */
export default function Beyond() {
  return (
    <section id="beyond" data-tone="ivory" aria-labelledby="beyond-title" className="relative overflow-hidden px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-8">{vibration.eyebrow}</p>
        <RevealText id="beyond-title" text={vibration.title} className="display text-[clamp(3rem,9vw,9rem)]" />

        {/* the audible band: a living string between two silent ones */}
        <Reveal className="mt-20 md:mt-28" y={16}>
          <div className="flex items-center">
            <span className="h-px flex-[2] bg-[var(--line)]" />
            <div className="flex-[5]">
              <VibratingString className="h-14" idle={1.2} label="The band of vibration humans can hear, 20 to 20,000 hertz" />
            </div>
            <span className="h-px flex-[2] bg-[var(--line)]" />
          </div>
          <div className="mt-3 grid grid-cols-[2fr_5fr_2fr] text-[0.6rem] uppercase tracking-[0.3em] text-[var(--accent)]">
            <span className="col-start-2 flex justify-between">
              <span>{vibration.band.low}</span>
              <span>{vibration.band.high}</span>
            </span>
          </div>
          <p className="mt-8 text-center font-serif text-xl italic text-[var(--muted)] md:text-2xl">{vibration.band.line}</p>
        </Reveal>

        <div className="mt-24 grid items-center gap-12 md:mt-36 md:grid-cols-12">
          {media.interlude && (
            <Figure slot="interlude" ratio="4/5" depth={0.12} sizes="(min-width: 768px) 28rem, 90vw" className="w-full max-w-sm md:col-span-5" />
          )}
          <div className="md:col-span-6 md:col-start-7">
            <Reveal as="p" className="eyebrow !text-[var(--muted)]">{vibration.inputsTitle}</Reveal>
            <Reveal as="ul" className="mt-5 flex flex-wrap gap-x-5 gap-y-1" stagger={0.08}>
              {vibration.inputs.map((w, i) => (
                <li key={w} className="display text-[clamp(1.8rem,3vw,2.8rem)] italic text-[var(--accent)]">
                  {w}
                  {i < vibration.inputs.length - 1 && <span aria-hidden className="ml-5 not-italic text-[var(--line)]">·</span>}
                </li>
              ))}
            </Reveal>
            <Reveal as="p" className="display mt-12 text-[clamp(2.2rem,4vw,3.8rem)] leading-tight">{vibration.belief}</Reveal>

            {/* evidence, for whoever wants it */}
            <details className="group mt-10" onToggle={() => ScrollTrigger.refresh()}>
              <summary className="inline-flex cursor-pointer list-none items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)] hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
                <span className="h-px w-8 bg-[var(--accent)]" />
                {vibration.scienceLabel}
                <span aria-hidden className="transition-transform duration-500 group-open:rotate-45">+</span>
              </summary>
              <ol className="mt-6 space-y-3 border-l border-[var(--line)] pl-5 text-[0.8rem] leading-relaxed text-[var(--muted)]">
                {vibration.science.map((s) => (
                  <li key={s.href}>
                    {s.claim}{" "}
                    <a href={s.href} target="_blank" rel="noreferrer" className="underline decoration-[var(--line)] underline-offset-2 hover:text-[var(--accent)]">
                      {s.label}
                    </a>
                  </li>
                ))}
                <li className="italic">{vibration.honesty}</li>
              </ol>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
