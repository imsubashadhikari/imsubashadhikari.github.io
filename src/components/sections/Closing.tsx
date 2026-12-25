import Particles from "../Particles";
import { Reveal, RevealText } from "../Reveal";
import VibratingString from "../VibratingString";
import { closing } from "@/content/practice";
import { links, site } from "@/content/site";
import { mantras } from "@/content/about";

export default function Closing() {
  const year = new Date().getFullYear();
  return (
    <footer id="conversation" data-tone="maroon" aria-labelledby="closing-title" className="relative overflow-hidden px-[var(--gutter)] pb-10 pt-24 md:pt-56">
      <Particles density={0.5} className="opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <p className="eyebrow deva mb-8">{closing.eyebrow}</p>
        <RevealText as="h2" id="closing-title" text={closing.title} className="display text-[clamp(2.4rem,6vw,6rem)]" />
        <Reveal as="p" className="display mt-2 text-[clamp(2.4rem,6vw,6rem)] italic text-[var(--accent)]">{closing.titleEnd}</Reveal>

        <Reveal className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12" stagger={0.12}>
          <div className="md:col-span-7">
            <a href={`mailto:${site.email}`} data-cursor="Write" className="group inline-block font-serif text-[clamp(1.5rem,3.4vw,3rem)] italic">
              {site.email}
              <span className="mt-2 block h-px w-full origin-left scale-x-[0.3] bg-[var(--accent)] transition-transform duration-700 group-hover:scale-x-100" />
            </a>
          </div>
          <ul className="flex flex-col gap-3 text-[0.7rem] uppercase tracking-[0.32em] text-[var(--muted)] md:col-span-4 md:col-start-9">
            <li><a className="hover:text-[var(--accent)]" href={links.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>
            <li><a className="hover:text-[var(--accent)]" href={links.facebook} target="_blank" rel="noreferrer">Facebook ↗</a></li>
            <li><a className="hover:text-[var(--accent)]" href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a></li>
            <li><a className="hover:text-[var(--accent)]" href={links.youtube} target="_blank" rel="noreferrer">YouTube ↗</a></li>
            <li><a className="hover:text-[var(--accent)]" href={links.manasukh} target="_blank" rel="noreferrer">Manasukh Dhvani ↗</a></li>
          </ul>
        </Reveal>

        <VibratingString className="mt-20 h-16 md:mt-32" idle={3} />

        <div className="mt-10 text-center">
          <p lang="sa" className="deva mb-6 text-2xl text-[var(--accent)] md:text-3xl" title={`${mantras.aham.roman}: ${mantras.aham.gloss}`}>{mantras.aham.deva}</p>
          <p className="display whitespace-nowrap text-[clamp(2rem,8.4vw,9.5rem)] tracking-[0.04em]">SUBASH ADHIKARI</p>
          <p className="prose-serif mx-auto mt-4 max-w-xl italic text-[var(--muted)]">{site.signature}</p>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[var(--line)] pt-6 text-[0.6rem] uppercase tracking-[0.3em] text-[var(--muted)] sm:flex-row">
          <span>© {year} {site.name}</span>
          <a href="#top" className="hover:text-[var(--accent)]">Return to the beginning ↑</a>
        </div>
      </div>
    </footer>
  );
}
