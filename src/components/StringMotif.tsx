"use client";

import { useEffect, useRef } from "react";
import VibratingString from "./VibratingString";

/**
 * The persistent motif: a single vertical string down the left edge of the
 * page (desktop). It trembles with scroll and carries a bead (manka) that marks progress.
 */
export default function StringMotif() {
  const bead = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (bead.current) bead.current.style.transform = `translate3d(0, ${(p * 100).toFixed(2)}cqh, 0)`;
      raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed bottom-10 left-[calc(var(--gutter)/2-6px)] top-28 z-[60] hidden w-3 lg:block" style={{ containerType: "size" }}>
      <VibratingString vertical className="absolute inset-0 opacity-60" idle={0.3} scrollExcite interactive={false} autoPluck={false} />
      <div ref={bead} className="absolute left-1/2 top-0 -ml-[3px] will-change-transform">
        <div className="-mt-[5px] h-[10px] w-[6px] rotate-0 bg-[var(--accent)] [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]" />
      </div>
    </div>
  );
}
