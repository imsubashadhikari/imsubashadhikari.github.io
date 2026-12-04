import generated from "./media.generated.json";

/**
 * Photographs come ONLY from the /Resources folder.
 * `npm run dev` / `npm run build` convert them automatically (scripts/process-images.mjs).
 *
 * Each slot below finds its photo in one of two ways:
 *   1. Explicitly: set `file` to the file name inside /Resources (e.g. "guru-ji.jpg").
 *   2. Automatically: the first photo whose file name contains one of `match`.
 * A slot with no photo falls back to a line drawing, so nothing ever looks broken.
 */

export type Media = {
  id: string;
  source: string;
  width: number;
  height: number;
  widths: number[];
  blur: string;
  color: string;
  /** Transparent background (cut-out), shown without a backdrop. */
  alpha?: boolean;
  /** Where the face (or person) is, as fractions of the image; set by the photo pipeline. */
  focus?: { x: number; y: number; face: number; by?: string };
};

const all = generated as Record<string, Media>;

type SlotDef = { file?: string; match: string[]; alt: string };

export const slots = {
  portrait: { match: ["subash", "portrait", "profile"], alt: "Subash Adhikari with a tanpura during riyaz" },
  welcome: { match: ["welcome"], alt: "Subash Adhikari in a traditional Nepali daura suruwal and dhaka topi" },
  travelDome: { match: ["travel-dome"], alt: "Subash Adhikari standing with arms folded before a white marble dome" },
  travelTower: { match: ["travel-tower"], alt: "Subash Adhikari standing below a tall red sandstone tower" },
  travelArch: { match: ["travel-arch"], alt: "Subash Adhikari leaping in a stone archway" },
  travelGarden: { match: ["travel-garden"], alt: "Subash Adhikari in a garden, a lotus-shaped building behind" },
  portraitTanpura: { match: ["subash-tanpura", "singing", "riyaz", "practice"], alt: "Subash Adhikari with the tanpura" },
  guru: { match: ["guru", "bishnu", "guruji", "gurudev"], alt: "Pt. Bishnu Acharya, Dhrupad guru, singing" },
  guruWith: { match: ["with-guru", "guru-shishya", "blessing", "lesson-guru"], alt: "Sitting before the guru" },
  tanpura: { match: ["tanpura", "tanpur", "tambura", "tampura"], alt: "A tanpura, standing upright" },
  tanpuraSide: { match: ["tanpura"], alt: "A tanpura in golden wood with ivory inlay" },
  tanpuraRest: { match: ["tanpura"], alt: "A tanpura with floral inlay, resting at an angle" },
  pakhawaj: { match: ["pakhawaj", "pakhavaj", "pakhwaj", "mridang"], alt: "Pakhawaj" },
  classroom: { match: ["class", "lesson", "student", "teaching"], alt: "A lesson at Manasukh Dhvani" },
  baithak: { match: ["baithak", "concert", "event", "stage", "program"], alt: "Dhvani Baithak gathering" },
  abin: { match: ["abin"], alt: "Abin Acharya" },
  stillness: { match: ["stillness"], alt: "Subash Adhikari resting against an old stone pillar" },
  landscape: { match: ["landscape"], alt: "Subash Adhikari on a stone path below a white stupa" },
  gathering: { match: ["gathering"], alt: "A large group gathered together in a hall" },
  studio: { match: ["studio"], alt: "Recording a Dhvani Samvad conversation in a lamp-lit studio" },
  interlude: { match: ["interlude"], alt: "Subash Adhikari leaning against an old stone pillar, a tall tower behind" },
} satisfies Record<string, SlotDef>;

export type Slot = keyof typeof slots;

/** Optional explicit assignments: slot → file name inside /Resources. */
const explicit: Partial<Record<Slot, string>> = {
  portrait: "subash-adhikari-manasukh-dhvani.jpg",
  tanpura: "tanpura3.png",
  tanpuraSide: "tanpura2.png",
  tanpuraRest: "tanpura1.png",
  guru: "pt-bishnu-acharya.jpg",
  stillness: "DSC01821.jpg",
  landscape: "IMG_9869.JPG",
  interlude: "DSC01817.jpg",
  gathering: "IMG_6200.HEIC",
  welcome: "IMG_6436.HEIC",
  travelDome: "DSC01939.jpg",
  travelTower: "DSC01870.jpg",
  travelArch: "DSC01856.jpg",
  travelGarden: "DSC01760.jpg",
  studio: "IMG_6740.HEIC",
};

const list = Object.values(all);
const used = new Set<string>();

function find(slot: Slot): Media | undefined {
  const file = explicit[slot];
  if (file) return list.find((m) => m.source === file || m.source.endsWith(`/${file}`));
  const words = slots[slot].match;
  return list.find((m) => {
    const name = m.source.toLowerCase().replace(/[\s_]+/g, "-");
    return words.some((w) => name.includes(w));
  });
}

export const media: Partial<Record<Slot, Media>> = {};
// more specific slots first so "with-guru" is not taken by "guru"
for (const slot of ["guruWith", "portraitTanpura", "abin", "guru", "tanpura", "tanpuraSide", "tanpuraRest", "pakhawaj", "baithak", "classroom", "portrait", "stillness", "landscape", "interlude", "gathering", "studio", "welcome", "travelDome", "travelTower", "travelArch", "travelGarden"] as Slot[]) {
  const m = find(slot);
  if (m && !used.has(m.id)) {
    media[slot] = m;
    used.add(m.id);
  }
}

/** Photos in /Resources not placed in any slot (not shown). */
export const gallery: Media[] = list.filter((m) => !used.has(m.id));

export const altFor = (slot: Slot) => slots[slot].alt;
