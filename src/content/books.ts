import built from "./books.generated.json";

/**
 * The free ebooks. The books themselves are written in /ebooks and built with
 * `npm run ebooks`, which puts the PDFs and covers in /public/books.
 */
const list = [
  { slug: "prabhatam-the-quiet-morning", deva: "प्रभातम्", roman: "Prabhatam", title: "The Quiet Morning", line: "Twenty minutes, before the world begins." },
  { slug: "svara-sadhana-tune-yourself", deva: "स्वरसाधना", roman: "Svara Sadhana", title: "Tune Yourself", line: "Five things that set the note of a life." },
  { slug: "maunam-less-noise", deva: "मौनम्", roman: "Maunam", title: "Less Noise", line: "Twenty-one days towards quiet." },
  { slug: "shravanam-the-art-of-listening", deva: "श्रवणम्", roman: "Shravanam", title: "The Art of Listening", line: "To silence, to music, to one another." },
];

export const books = list.map((b) => ({
  ...b,
  pages: built.find((x) => x.slug === b.slug)?.pages ?? 0,
  mb: built.find((x) => x.slug === b.slug)?.mb ?? 0,
  pdf: `/books/${b.slug}.pdf`,
  cover: (w: 360 | 720) => `/books/${b.slug}-${w}.webp`,
}));

export const library = {
  eyebrow: "VII · ग्रन्थ",
  title: "Free books",
  lede: "Four small books. Yours to keep.",
};
