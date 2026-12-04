"use client";

import { useRef, type ReactNode } from "react";
import Figure from "../Figure";
import { media } from "@/content/media";
import { journey, type JourneyPanel } from "@/content/sound";
import { swaras } from "@/content/site";
import { gsap, useIsoLayoutEffect } from "@/lib/gsap";

/** Raga unfolding: swaras rising one step at a time, like lamps being lit. */
function AlapLadder() {
  return (
    <div aria-hidden className="relative flex h-full items-end justify-between gap-2 px-2">
      {[...swaras, { deva: "सां", latin: "Sa'" }].map((s, i) => (
        <div key={s.latin} className="flex flex-col items-center gap-3" style={{ marginBottom: `${i * 9}%` }}>
          <span className="deva text-2xl text-[var(--fg)] md:text-3xl">{s.deva}</span>
          <span className="h-10 w-px bg-gradient-to-b from-[var(--accent)] to-transparent" />
        </div>
      ))}
    </div>
  );
}

function Lineage() {
  const steps = [
    { name: "Pt. Bidur Mallik", note: "Darbhanga" },
    { name: "Pt. Bishnu Acharya", note: "Guru" },
    { name: "Shishya", note: "Still learning" },
  ];
  return (
    <ol className="relative space-y-7 border-l border-[var(--line)] pl-6">
      {steps.map((s) => (
        <li key={s.name} className="relative">
          <span aria-hidden className="absolute -left-[1.72rem] top-2 h-2 w-2 rotate-45 bg-[var(--accent)]" />
          <p className="font-serif text-xl leading-tight">{s.name}</p>
          <p className="eyebrow mt-1 !text-[0.6rem] !text-[var(--muted)]">{s.note}</p>
        </li>
      ))}
    </ol>
  );
}

function Chautal() {
  return (
    <div className="mt-6">
      <p className="eyebrow mb-3 !text-[0.6rem]">Chautal · चौताल</p>
      <div className="grid grid-cols-6 gap-y-4 border-t border-[var(--line)] pt-3 sm:grid-cols-12">
        {journey.chautal.bols.map((b, i) => (
          <div key={i} className={`flex flex-col items-center ${i % 2 === 0 ? "border-l border-[var(--line)]" : ""}`}>
            <span className="h-4 text-xs text-[var(--accent)]">{journey.chautal.markers[i]}</span>
            <span className="deva text-lg">{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A single held note: Sa, sustained against the drone, breathing slowly. */
function HeldNote() {
  return (
    <div aria-hidden className="flex aspect-[4/5] flex-col justify-center">
      <span className="deva text-[clamp(5rem,10vw,9rem)] leading-none text-[var(--fg)]">सा</span>
      <div className="relative mt-8 h-px w-full overflow-hidden bg-[var(--line)]">
        <span className="held absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-[var(--accent)] to-transparent" />
      </div>
      <p className="mt-4 text-[0.6rem] uppercase tracking-[0.35em] text-[var(--muted)]">held · ठहराउ</p>
    </div>
  );
}

function Art({ panel }: { panel: JourneyPanel }) {
  switch (panel.art) {
    case "tanpura":
      return media.tanpuraSide ? (
        <div className="relative">
          <div aria-hidden className="absolute inset-[-10%] bg-[radial-gradient(closest-side,rgba(242,233,220,0.16),transparent)]" />
          <Figure slot="tanpuraSide" ratio="3/4" depth={0} sizes="(min-width: 768px) 24vw, 80vw" className="relative" />
        </div>
      ) : (
        <HeldNote />
      );
    case "lineage":
      return (
        <div className="grid grid-cols-2 items-end gap-6">
          {media.guru ? (
            <Figure slot="guru" ratio="3/4" depth={0} caption="Pt. Bishnu Acharya" sizes="(min-width: 768px) 14vw, 40vw" />
          ) : (
            <span />
          )}
          <Lineage />
        </div>
      );
    case "riyaz":
      return media.portraitTanpura ? (
        <Figure slot="portraitTanpura" ratio="3/4" depth={0} sizes="(min-width: 768px) 24vw, 80vw" />
      ) : (
        <HeldNote />
      );
    case "alap":
      return <div className="aspect-[4/5]"><AlapLadder /></div>;
    case "pakhawaj":
      return (
        <div>
          <Figure slot="pakhawaj" ratio="4/3" depth={0} sizes="(min-width: 768px) 24vw, 80vw" />
          <Chautal />
        </div>
      );
    case "baithak":
      return media.baithak ? (
        <Figure slot="baithak" ratio="4/5" depth={0} sizes="(min-width: 768px) 24vw, 80vw" />
      ) : (
        <div aria-hidden className="flex aspect-[4/5] flex-col justify-center border-y border-[var(--line)]">
          <span className="deva text-[clamp(3rem,6vw,5.5rem)] leading-[1.1] text-[var(--fg)]">ध्वनि<br />बैठक</span>
          <span className="mt-6 font-serif text-xl italic text-[var(--muted)]">an evening of listening</span>
        </div>
      );
  }
}

function Panel({ panel, children }: { panel?: JourneyPanel; children?: ReactNode }) {
  return (
    <article
      data-panel
      className="relative flex w-[86vw] shrink-0 flex-col gap-8 border-l border-[var(--line)] px-6 py-10 sm:w-[70vw] md:h-full md:w-[78vw] md:flex-row md:items-center md:gap-14 md:px-14 md:py-0 lg:w-[62vw]"
      aria-labelledby={panel ? `j-${panel.id}` : undefined}
    >
      {panel ? (
        <>
          <div className="md:w-[52%]">
            <div className="flex items-baseline gap-5">
              <span className="font-sans text-xs tracking-[0.3em] text-[var(--accent)]">{panel.index}</span>
              <span data-parallax className="deva text-[clamp(3.6rem,8vw,8rem)] leading-none text-[var(--fg)]/90">{panel.deva}</span>
            </div>
            <h3 id={`j-${panel.id}`} className="display mt-6 text-[clamp(1.8rem,3vw,3rem)]">{panel.title}</h3>
            <p className="prose-serif mt-5 max-w-lg text-[var(--muted)]">{panel.body}</p>
          </div>
          <div className="w-full max-w-sm md:w-[40%]">
            <Art panel={panel} />
          </div>
        </>
      ) : (
        children
      )}
    </article>
  );
}

/**
 * Horizontal storytelling. On desktop the section pins and vertical scroll
 * moves the track sideways; on touch screens it is a native swipe row with snap.
 */
export default function Journey() {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const dist = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set("[data-progress]", { scaleX: self.progress }),
        },
      });
      el.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => {
        const big = p.querySelector("[data-parallax]");
        if (big) gsap.fromTo(big, { xPercent: 12 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="journey" data-tone="maroon" aria-labelledby="journey-title" className="relative overflow-hidden md:h-[100svh]">
      <div className="flex h-full flex-col">
        <div className="flex items-end justify-between px-[var(--gutter)] pb-4 pt-24 md:pt-28">
          <div>
            <p className="eyebrow mb-3">{journey.eyebrow}</p>
            <h2 id="journey-title" className="display text-[clamp(2rem,4vw,3.6rem)]">{journey.title}</h2>
          </div>
          <p className="hidden whitespace-nowrap text-[0.6rem] uppercase tracking-[0.35em] text-[var(--muted)] md:block">{journey.hint} →</p>
          <p className="whitespace-nowrap text-[0.6rem] uppercase tracking-[0.35em] text-[var(--muted)] md:hidden">Swipe →</p>
        </div>
        <div className="mx-[var(--gutter)] hidden h-px bg-[var(--line)] md:block">
          <div data-progress className="h-px origin-left scale-x-0 bg-[var(--accent)]" />
        </div>

        <div className="snap-row flex-1 overflow-x-auto md:overflow-visible" tabIndex={0} aria-label="Journey panels, scroll sideways">
          <div data-track className="flex h-full w-max pl-[var(--gutter)] will-change-transform">
            {journey.panels.map((p) => (
              <Panel key={p.id} panel={p} />
            ))}
            <div className="w-[var(--gutter)] shrink-0 md:w-[20vw]" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

