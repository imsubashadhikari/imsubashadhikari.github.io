import Figure from "../Figure";
import { Reveal, RevealText } from "../Reveal";
import { media, type Slot } from "@/content/media";
import { travels } from "@/content/travels";

/**
 * How far to zoom so the face reads at about `target` of the frame height,
 * never less than the full photo and never so far that it turns soft.
 */
function zoomFor(slot: Slot, target: number) {
  const face = media[slot]?.focus?.face;
  return face ? Math.min(2, Math.max(1, target / face)) : 1;
}

/** A few moments from travels: placed, cropped and zoomed around Subash, at every screen size. */
export default function Travels() {
  const items = travels.items.filter((t) => media[t.slot]);
  if (!items.length) return null;
  return (
    <section id="travels" data-tone="deep" aria-labelledby="travels-title" className="relative overflow-hidden px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow mb-8">{travels.eyebrow}</p>
            <RevealText id="travels-title" text={travels.title} className="display text-[clamp(2.6rem,6vw,6rem)]" />
          </div>
          <Reveal as="p" className="prose-serif text-[var(--muted)] md:col-span-5 md:col-start-8 md:self-end">{travels.lede}</Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 md:mt-28 md:grid-cols-12 md:gap-x-10 md:gap-y-20">
          {items.map((t) => (
            <Figure
              key={t.slot}
              slot={t.slot}
              caption={t.caption}
              ratio={t.ratio}
              ratioMd={t.ratioMd}
              zoom={zoomFor(t.slot, t.faceTarget)}
              depth={0.1}
              className={t.className}
              sizes={t.sizes}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
