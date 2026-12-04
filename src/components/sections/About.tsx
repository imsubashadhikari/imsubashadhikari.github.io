import { Reveal, RevealText } from "../Reveal";
import { about, mantras, philosophy } from "@/content/about";

/** Who Subash is, plainly: the introduction a first-time visitor needs. */
export default function About() {
  return (
    <section id="about" data-tone="ivory" aria-labelledby="about-title" className="relative px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-8">{about.eyebrow}</p>
            <RevealText id="about-title" text={about.title} className="display text-[clamp(2.6rem,5.6vw,5.4rem)]" />
            <Reveal as="p" className="prose-serif mt-8 max-w-md italic text-[var(--muted)]">{about.lede}</Reveal>
          </div>
          <Reveal className="prose-serif space-y-6 md:col-span-6 md:col-start-7 md:pt-24" stagger={0.12}>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
        </div>

        <div className="mt-24 border-t border-[var(--line)] pt-14 md:mt-32 md:pt-20">
          <Reveal as="ul" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
            {philosophy.lines.map((l) => (
              <li key={l} className="display text-[clamp(1.8rem,2.8vw,2.8rem)]">{l}</li>
            ))}
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
            <p className="font-serif text-2xl italic text-[var(--accent)] md:text-3xl">{philosophy.signature}</p>
            <p className="text-right">
              <span lang="sa" className="deva block text-2xl text-[var(--fg)] md:text-3xl">{mantras.aham.deva}</span>
              <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)]">{mantras.aham.roman} · {mantras.aham.gloss}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
