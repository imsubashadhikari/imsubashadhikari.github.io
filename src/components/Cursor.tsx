"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A refined cursor for fine pointers only. It never captures events, keeps
 * keyboard focus styles intact, and is not created on touch screens or for
 * visitors who prefer reduced motion.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, scale = 1, target = 1, shown = false;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x; ry = y;
        dot.current?.style.setProperty("opacity", "1");
        ring.current?.style.setProperty("opacity", "1");
      }
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, label, summary");
      const l = t?.dataset.cursor ?? "";
      setLabel(l);
      target = t ? (l ? 3.2 : 1.9) : 1;
    };
    const onLeave = () => {
      shown = false;
      dot.current?.style.setProperty("opacity", "0");
      ring.current?.style.setProperty("opacity", "0");
    };
    const onDown = () => (target *= 0.8);
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      scale += (target - scale) * 0.15;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;
  return (
    // light strokes with difference blending: inverts against whatever is behind,
    // so it is equally visible on the dark opening, maroon sections and ivory pages
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200] mix-blend-difference">
      <div ref={ring} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300">
        <div className="-ml-[18px] -mt-[18px] flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#f4ede3]">
          {label && <span className="whitespace-nowrap font-sans text-[3.2px] font-medium uppercase tracking-[0.2em] text-[#f4ede3]">{label}</span>}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 opacity-0">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-[#f4ede3]" />
      </div>
    </div>
  );
}
