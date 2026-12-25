"use client";

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** Resting shimmer, in viewBox units (0–50). */
  idle?: number;
  /** Respond to the pointer passing over it. */
  interactive?: boolean;
  /** Listen for the global "string:pluck" event. */
  listen?: boolean;
  /** Excite slightly with scroll velocity. */
  scrollExcite?: boolean;
  vertical?: boolean;
  label?: string;
  /** Pluck itself gently every few seconds, so the string is always alive. */
  autoPluck?: boolean;
};

/**
 * A thin string rendered as a standing wave. It rests with a faint shimmer,
 * and rings out when plucked: pointer, scroll, or a "string:pluck" event.
 */
export default function VibratingString({
  className = "",
  idle = 2.5,
  interactive = true,
  listen = true,
  scrollExcite = false,
  vertical = false,
  label,
  autoPluck = true,
}: Props) {
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const energy = useRef(0);
  const pluckAt = useRef(0.5);

  useEffect(() => {
    const path = pathRef.current, glow = glowRef.current, wrap = wrapRef.current;
    if (!path || !glow || !wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 48;
    let raf = 0, visible = true, lastY = window.scrollY;

    const shape = (t: number) => {
      const e = energy.current;
      const amp = idle + e * 34;
      const p = pluckAt.current;
      let d = "";
      for (let i = 0; i <= N; i++) {
        const x = i / N;
        // mix of harmonics; pluck position shapes which ones sound
        const y =
          Math.sin(Math.PI * x) * Math.sin(t * 0.018) * amp * Math.sin(Math.PI * p) +
          Math.sin(2 * Math.PI * x) * Math.sin(t * 0.036 + 1) * amp * 0.45 * Math.sin(2 * Math.PI * p) +
          Math.sin(3 * Math.PI * x) * Math.sin(t * 0.054 + 2) * amp * 0.25 * Math.sin(3 * Math.PI * p);
        const X = (x * 1000).toFixed(1);
        const Y = (50 + y).toFixed(2);
        d += vertical ? `${i ? "L" : "M"}${Y} ${X}` : `${i ? "L" : "M"}${X} ${Y}`;
      }
      path.setAttribute("d", d);
      glow.setAttribute("d", d);
      glow.style.opacity = String(Math.min(0.7, e * 1.2));
      energy.current *= 0.975;
    };

    const loop = (t: number) => {
      if (visible) shape(t);
      raf = requestAnimationFrame(loop);
    };

    if (reduce) shape(0);
    else raf = requestAnimationFrame(loop);

    const pluck = (strength = 1, at = 0.5) => {
      if (reduce) return;
      energy.current = Math.min(1.2, energy.current + strength);
      pluckAt.current = Math.min(0.9, Math.max(0.1, at));
    };

    // a soft, irregular pluck every few seconds while on screen, like a tanpura being played
    let auto = 0;
    const schedule = () => {
      auto = window.setTimeout(() => {
        if (visible && !document.hidden) pluck(0.14 + Math.random() * 0.12, 0.3 + Math.random() * 0.4);
        schedule();
      }, 2600 + Math.random() * 2200);
    };
    if (autoPluck && !reduce) {
      window.setTimeout(() => visible && pluck(0.3, 0.5), 600);
      schedule();
    }

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect();
      const at = vertical ? (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width;
      pluck(Math.min(0.5, Math.abs(vertical ? ev.movementX : ev.movementY) / 40 + 0.05), at);
    };
    const onDown = (ev: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pluck(0.9, vertical ? (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width);
    };
    const onEvent = (ev: Event) => pluck((ev as CustomEvent).detail?.strength ?? 0.8, 0.3 + Math.random() * 0.4);
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (dy > 2) pluck(Math.min(0.08, dy / 900), 0.5);
    };

    if (interactive) {
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerdown", onDown);
    }
    if (listen) window.addEventListener("string:pluck", onEvent);
    if (scrollExcite) window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    return () => {
      window.clearTimeout(auto);
      cancelAnimationFrame(raf);
      io.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("string:pluck", onEvent);
      window.removeEventListener("scroll", onScroll);
    };
  }, [idle, interactive, listen, scrollExcite, vertical, autoPluck]);

  return (
    <div ref={wrapRef} className={className} aria-hidden={!label} role={label ? "img" : undefined} aria-label={label}>
      <svg
        viewBox={vertical ? "0 0 100 1000" : "0 0 1000 100"}
        preserveAspectRatio="none"
        className="block h-full w-full overflow-visible"
      >
        <path ref={glowRef} fill="none" stroke="var(--gold-soft)" strokeWidth="4" vectorEffect="non-scaling-stroke" opacity="0" style={{ filter: "blur(3px)" }} />
        <path ref={pathRef} fill="none" stroke="var(--accent)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** Pluck every listening string on the page. */
export function pluckStrings(strength = 0.8) {
  window.dispatchEvent(new CustomEvent("string:pluck", { detail: { strength } }));
}
