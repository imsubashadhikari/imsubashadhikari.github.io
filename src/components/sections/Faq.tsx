"use client";

import { RevealText } from "../Reveal";
import { faq } from "@/content/about";
import { ScrollTrigger } from "@/lib/gsap";

/** Plain answers to the questions people actually search for. Native <details>; re-measures scroll effects when one opens. */
export default function Faq() {
  return (
    <section id="questions" data-tone="ivory" aria-labelledby="faq-title" className="relative px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow deva mb-8">{faq.eyebrow}</p>
          <RevealText id="faq-title" text={faq.title} className="display text-[clamp(2.4rem,4.6vw,4.4rem)]" />
        </div>
        <div className="border-t border-[var(--line)] md:col-span-7 md:col-start-6">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-[var(--line)]" onToggle={() => ScrollTrigger.refresh()}>
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 font-serif text-xl md:text-2xl [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif font-normal">{item.q}</h3>
                <span aria-hidden className="text-[var(--accent)] transition-transform duration-500 group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-8 leading-relaxed text-[var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
