"use client";

import { createElement, useRef, type ElementType, type ReactNode } from "react";
import { gsap, onIntroDone, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

type TextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay in seconds after the trigger. */
  delay?: number;
  stagger?: number;
  /** Animate immediately after the opening instead of on scroll. */
  onLoad?: boolean;
  id?: string;
};

/**
 * Headline reveal: each word rises out of its own mask, staggered.
 * Words are split during render (no layout shift); the accessible name is the plain text.
 */
export function RevealText({ text, as = "h2", className = "", delay = 0, stagger = 0.06, onLoad = false, id }: TextProps) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = el.querySelectorAll<HTMLElement>(".mask > span");
    gsap.set(words, { yPercent: 115, rotate: 3 });
    let off = () => {};
    const ctx = gsap.context(() => {
      const play = () =>
        gsap.to(words, { yPercent: 0, rotate: 0, duration: 1.25, ease: "expo.out", stagger, delay });
      if (onLoad) off = onIntroDone(play);
      else
        gsap.to(words, {
          yPercent: 0, rotate: 0, duration: 1.25, ease: "expo.out", stagger, delay,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
    }, el);
    return () => {
      off();
      ctx.revert();
    };
  }, [text]);

  const lines = text.split("\n");
  return createElement(
    as,
    { ref, className, id, "aria-label": text.replace(/\n/g, " ") },
    lines.map((line, li) => (
      <span key={li} aria-hidden className="block">
        {line.split(" ").map((w, i) => (
          <span key={i} className="mask">
            <span>{w}</span>
            {" "}
          </span>
        ))}
      </span>
    )),
  );
}

type FadeProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  y?: number;
  delay?: number;
  /** Stagger direct children instead of the block itself. */
  stagger?: number;
};

/** Soft rise-and-fade for paragraphs and groups. */
export function Reveal({ children, className = "", as = "div", y = 28, delay = 0, stagger }: FadeProps) {
  const ref = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = stagger ? Array.from(el.children) : [el];
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.3, ease: "power3.out", delay, stagger: stagger ?? 0,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);
  return createElement(as, { ref, className }, children);
}
