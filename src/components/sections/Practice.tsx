"use client";

import { useRef } from "react";
import Figure from "../Figure";
import { Reveal, RevealText } from "../Reveal";
import { practice } from "@/content/practice";
import { media } from "@/content/media";
import { gsap, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * The Quiet Practice: a single day, from first light to night. On desktop a
 * large clock stays in place and changes as the moments pass beneath it.
 */
export default function Practice() {
  const ref = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (time: string, animate: boolean) => {
      if (!clock.current || clock.current.textContent === time) return;
      clock.current.textContent = time;
      if (animate) gsap.fromTo(clock.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
    };
    const triggers = Array.from(el.querySelectorAll<HTMLElement>("[data-moment]")).map((m) =>
      ScrollTrigger.create({
        trigger: m,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: (self) => self.isActive && show(m.dataset.time ?? "", true),
      }),
    );
    // after a re-measure, show the time of the moment actually on screen
    const sync = () => {
      const active = triggers.filter((t) => t.isActive).pop();
      if (active) show((active.trigger as HTMLElement).dataset.time ?? "", false);
    };
    ScrollTrigger.addEventListener("refresh", sync);
    return () => {
      ScrollTrigger.removeEventListener("refresh", sync);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={ref} id="practice" data-tone="sand" aria-labelledby="practice-title" className="relative px-[var(--gutter)] py-20 md:py-48">
      {/* first light */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(ellipse_at_70%_0%,rgba(226,196,156,0.35),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <p className="eyebrow mb-8">{practice.eyebrow}</p>
        <RevealText id="practice-title" text={practice.title} className="display text-[clamp(3rem,9vw,9rem)]" />
        <Reveal as="p" className="prose-serif mt-8 max-w-md italic text-[var(--muted)]">{practice.lede}</Reveal>

        <div className="mt-24 md:grid md:grid-cols-12 md:gap-10">
          <div className="hidden md:col-span-4 md:block">
            <div className="sticky top-[40vh]">
              <span ref={clock} aria-hidden className="display block text-[clamp(3rem,6vw,5.6rem)] italic text-[var(--accent)]">
                {practice.moments[0].time}
              </span>
              <div className="mt-4 h-px w-24 bg-[var(--line)]" />
            </div>
          </div>
          <ol className="space-y-28 md:col-span-8 md:space-y-48">
            {practice.moments.map((m, i) =>
              m.slot && media[m.slot] ? (
                <li key={m.line} data-moment data-time={m.time} className={`grid items-end gap-8 sm:grid-cols-2 ${i % 2 ? "sm:[direction:rtl]" : ""}`}>
                  <Figure slot={m.slot} ratio="4/5" depth={0.1} className="[direction:ltr]" sizes="(min-width: 768px) 28vw, 90vw" />
                  <div className="[direction:ltr]">
                    <p className="eyebrow mb-4 md:hidden">{m.time}</p>
                    <Reveal as="p" className="font-serif text-[clamp(1.6rem,2.6vw,2.4rem)] leading-snug">{m.line}</Reveal>
                  </div>
                </li>
              ) : (
                // words only: a quiet line, set large, with room around it
                <li key={m.line} data-moment data-time={m.time} className="py-6 md:py-16">
                  <p className="eyebrow mb-4 md:hidden">{m.time}</p>
                  <Reveal as="p" className="max-w-xl font-serif text-[clamp(1.9rem,3.4vw,3.2rem)] italic leading-snug text-[var(--fg)]/85">{m.line}</Reveal>
                </li>
              ),
            )}
          </ol>
        </div>

        <Reveal className="mx-auto mt-24 max-w-3xl text-center md:mt-40" stagger={0.25}>
          {practice.closing.map((l) => (
            <p key={l} className="display text-[clamp(1.8rem,3.6vw,3.4rem)] first:text-[var(--fg)] [&:not(:first-child)]:mt-4 [&:not(:first-child)]:italic [&:not(:first-child)]:text-[var(--muted)]">
              {l}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
