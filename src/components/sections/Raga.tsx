import { Reveal, RevealText } from "../Reveal";
import { raga } from "@/content/about";

/** Raga, listening and wellbeing: education, experience and evidence kept clearly apart. */
export default function Raga() {
  return (
    <section id="raga" data-tone="parchment" aria-labelledby="raga-title" className="relative px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-8">{raga.eyebrow}</p>
        <RevealText id="raga-title" text={raga.title} className="display max-w-4xl text-[clamp(2.6rem,6vw,6rem)]" />
        <Reveal as="p" className="prose-serif mt-8 max-w-2xl text-[var(--muted)]">{raga.lede}</Reveal>

        <Reveal className="mt-20 grid gap-12 border-t border-[var(--line)] pt-12 md:grid-cols-3 md:gap-10" stagger={0.15}>
          {raga.columns.map((c, i) => (
            <div key={c.title}>
              <span className="font-sans text-xs tracking-[0.3em] text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-serif text-3xl">{c.title}</h3>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">{c.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal as="p" className="mt-16 max-w-3xl border-l-2 border-[var(--accent)] pl-6 font-serif text-lg italic leading-relaxed text-[var(--fg)]/80">
          {raga.note}
        </Reveal>
      </div>
    </section>
  );
}
