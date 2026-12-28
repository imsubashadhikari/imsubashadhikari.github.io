import { Reveal, RevealText } from "../Reveal";
import { books, library } from "@/content/books";

/** The free ebooks: four covers, each opening its PDF. */
export default function Library() {
  return (
    <section id="library" data-tone="ivory" aria-labelledby="library-title" className="relative px-[var(--gutter)] py-20 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow mb-8">{library.eyebrow}</p>
            <RevealText id="library-title" text={library.title} className="display text-[clamp(2.6rem,6vw,6rem)]" />
          </div>
          <Reveal as="p" className="prose-serif text-[var(--muted)] md:col-span-5 md:col-start-8 md:self-end">{library.lede}</Reveal>
        </div>

        <Reveal as="ul" stagger={0.12} className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-24 lg:grid-cols-4 lg:gap-x-10">
          {books.map((b) => (
            <li key={b.slug} className="flex flex-col">
              <a href={b.pdf} target="_blank" rel="noopener" data-cursor="Read" aria-label={`Read ${b.roman}, ${b.title} (PDF, ${b.pages} pages, opens in a new tab)`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export: already sized and compressed */}
                <img
                  src={b.cover(720)}
                  srcSet={`${b.cover(360)} 360w, ${b.cover(720)} 720w`}
                  sizes="(min-width: 1024px) 21vw, 44vw"
                  width={720}
                  height={1020}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[12/17] h-auto w-full rounded-[2px] shadow-[0_18px_40px_-18px_rgba(58,29,28,0.55)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-focus-visible:-translate-y-2"
                />
                <h3 className="mt-6">
                  <span lang="sa" className="deva block text-2xl text-[var(--accent)] md:text-3xl">{b.deva}</span>
                  <span className="mt-1 block font-serif text-xl italic leading-tight md:text-2xl">{b.title}</span>
                </h3>
              </a>
              <a href={b.pdf} download aria-label={`Download ${b.title} (PDF, ${b.mb} MB)`} className="mt-3 self-start border-b border-[var(--line)] py-2 text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
                Download
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
