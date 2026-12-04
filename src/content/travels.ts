import type { Slot } from "./media";

/**
 * Travels. Photos come from /Resources (see the slots in media.ts).
 * `faceTarget`: how large the face should read in the frame (fraction of its height);
 * the crop zooms around the detected face to reach it.
 * No country or place names: the photos speak for themselves.
 */
export type Travel = {
  slot: Slot;
  caption: string;
  /** Frame shape on phones, and from tablet width up. */
  ratio: string;
  ratioMd: string;
  faceTarget: number;
  className: string;
  sizes: string;
};

export const travels = {
  eyebrow: "IX · भ्रमण",
  title: "Exploring",
  lede: "Nature and travel give perspective. Standing in front of something far older than any of my worries tends to put them in their place.",
  items: [
    {
      slot: "travelDome",
      caption: "Standing still for a while.",
      ratio: "4/5",
      ratioMd: "4/5",
      faceTarget: 0.06,
      className: "md:col-span-7",
      sizes: "(min-width: 768px) 55vw, 100vw",
    },
    {
      slot: "travelTower",
      caption: "Small, beside something very old.",
      ratio: "4/5",
      ratioMd: "3/4",
      faceTarget: 0.05,
      className: "md:col-span-5 md:mt-40",
      sizes: "(min-width: 768px) 40vw, 100vw",
    },
    {
      slot: "travelArch",
      caption: "Lightness, unplanned.",
      ratio: "4/5",
      ratioMd: "3/4",
      faceTarget: 0.04,
      className: "md:col-span-5",
      sizes: "(min-width: 768px) 40vw, 100vw",
    },
    {
      slot: "travelGarden",
      caption: "A quieter path through the garden.",
      ratio: "4/5",
      ratioMd: "4/3",
      faceTarget: 0.08,
      className: "md:col-span-7 md:mt-40",
      sizes: "(min-width: 768px) 55vw, 100vw",
    },
  ] satisfies Travel[],
};
