"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { links, nav, site } from "@/content/site";
import { drone, useDrone } from "@/lib/drone";
import { getLenis, scrollToTarget } from "@/lib/gsap";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Minimal top bar (name, sound, menu) and a full-screen menu that opens with
 * a curtain. Focus is trapped while open; Escape closes and restores focus.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sound = useDrone();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // hide the bar while scrolling down, show on the way up
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 160 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.getElementById("site")?.setAttribute("inert", "");
      requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("a,button")?.focus());
    } else {
      lenis?.start();
      document.getElementById("site")?.removeAttribute("inert");
    }
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a,button"));
        const all = [btn.current!, ...f];
        const i = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); all[all.length - 1].focus(); }
        else if (!e.shiftKey && i === all.length - 1) { e.preventDefault(); all[0].focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      scrollToTarget(`#${id}`);
      history.replaceState(null, "", `#${id}`);
    }, 650);
  };

  return (
    <>
      <a href="#main" className="sr-only z-[120] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-[var(--bg)] focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header
        className="fixed inset-x-0 top-0 z-[90] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
        style={{ transform: hidden && !open ? "translateY(-110%)" : "none" }}
      >
        {/* a soft veil appears once content scrolls beneath the bar, so text never collides */}
        <div
          aria-hidden
          className="absolute inset-0 border-b border-[var(--line)] bg-bg/80 backdrop-blur-md transition-opacity duration-700"
          style={{ opacity: scrolled && !open ? 1 : 0 }}
        />
        <div className={`relative flex items-center justify-between px-[var(--gutter)] transition-[padding] duration-700 ${scrolled && !open ? "py-4 md:py-5" : "py-5 md:py-7"} ${open ? "text-[#f2e9dc]" : "text-[var(--fg)]"}`}>
          <a href="#top" className="font-serif text-lg tracking-[0.22em] md:text-xl" aria-label={`${site.name}, back to the beginning`} onClick={() => setOpen(false)}>
            SUBASH ADHIKARI
          </a>
          <div className="flex items-center gap-6 md:gap-10">
            <button
              type="button"
              onClick={() => drone.toggle()}
              aria-pressed={sound}
              aria-label={sound ? "Silence the tanpura" : "Play the tanpura drone"}
              data-cursor={sound ? "Silence" : "Listen"}
              className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em]"
            >
              <span aria-hidden className="flex h-4 items-end gap-[3px]">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-px bg-current transition-all"
                    style={{
                      height: sound ? undefined : 4,
                      animation: sound ? `eq 1.${2 + i}s ease-in-out ${i * 0.15}s infinite alternate` : "none",
                    }}
                  />
                ))}
              </span>
              <span className="hidden sm:inline">{sound ? "Sound on" : "Sound"}</span>
            </button>
            <button
              ref={btn}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
              className="group flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em]"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-3 w-7">
                <span className="absolute left-0 top-0.5 h-px w-full bg-current transition-transform duration-500" style={{ transform: open ? "translateY(4px) rotate(18deg)" : "none" }} />
                <span className="absolute bottom-0.5 left-0 h-px w-full bg-current transition-transform duration-500" style={{ transform: open ? "translateY(-4px) rotate(-18deg)" : "scaleX(.6)", transformOrigin: "right" }} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[80] overflow-y-auto bg-[#3a1d1c] text-[#f2e9dc]"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: EASE } }}
            exit={{ clipPath: "inset(100% 0% 0% 0%)", transition: { duration: 0.75, ease: EASE, delay: 0.1 } }}
          >
            <div className="flex min-h-full flex-col justify-between px-[var(--gutter)] pb-10 pt-28 md:pt-32">
              <nav aria-label="Sections">
                <ol className="grid gap-1 md:gap-0">
                  {nav.map((item, i) => (
                    <li key={item.id} className="overflow-hidden border-b border-[#c39a6b]/15">
                      <m.a
                        href={`#${item.id}`}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); go(item.id); }}
                        className="group flex items-baseline gap-4 py-3 md:gap-10 md:py-4"
                        initial={{ y: "110%" }}
                        animate={{ y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 + i * 0.05 } }}
                        exit={{ y: "-110%", transition: { duration: 0.45, ease: EASE, delay: i * 0.02 } }}
                      >
                        <span className="w-6 font-sans text-[0.65rem] tracking-[0.2em] text-[#c39a6b]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="display text-[clamp(2rem,6vw,5.2rem)] transition-[transform,color] duration-700 group-hover:translate-x-4 group-hover:text-[#e2c49c] group-focus-visible:translate-x-4">
                          {item.label}
                        </span>
                        <span className="deva ml-auto hidden text-xl text-[#f2e9dc]/40 transition-colors group-hover:text-[#c39a6b] md:block">{item.deva}</span>
                      </m.a>
                    </li>
                  ))}
                </ol>
              </nav>
              <m.div
                className="mt-12 flex flex-col gap-6 text-sm text-[#f2e9dc]/60 md:flex-row md:items-end md:justify-between"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.7, duration: 0.8 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                <p className="max-w-sm font-serif text-lg italic">{site.signature}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.65rem] uppercase tracking-[0.3em]">
                  <li><a className="hover:text-[#e2c49c]" href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
                  <li><a className="hover:text-[#e2c49c]" href={links.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
                  <li><a className="hover:text-[#e2c49c]" href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
                  <li><a className="hover:text-[#e2c49c]" href={links.youtube} target="_blank" rel="noreferrer">YouTube</a></li>
                  <li><a className="hover:text-[#e2c49c]" href={links.manasukh} target="_blank" rel="noreferrer">Manasukh Dhvani</a></li>
                </ul>
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
