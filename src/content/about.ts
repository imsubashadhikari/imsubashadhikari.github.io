/**
 * About Subash Adhikari, and common questions.
 *
 * Facts used here: Dhrupad under Pt. Bishnu Acharya since 2079 BS, earlier
 * Khayal, co-founding Manasukh Dhvani with Abin Acharya (manasukhdhvani.com),
 * and the interests and philosophy Subash listed himself. Nothing else is
 * claimed: no awards, performances, qualifications or therapeutic credentials.
 */

/** Sanskrit phrases, in Devanagari, with a short gloss for readers who don't know them. */
export const mantras = {
  aham: { deva: "अहं ब्रह्मास्मि", roman: "Aham Brahmāsmi", gloss: "I am Brahman" },
  nada: { deva: "ॐ नादब्रह्मणे नमः", roman: "Om Nāda-Brahmaṇe Namaḥ", gloss: "Salutations to Nāda Brahman, the absolute as sound" },
};

export const philosophy = {
  lines: ["Train the body.", "Clear the mind.", "Nourish the inner life.", "Live with intention."],
  signature: "Less noise. More life.",
};

export const about = {
  eyebrow: "I · परिचय",
  title: "About Subash Adhikari",
  lede: "Still learning, all of it.",
  paragraphs: [
    "I learn Dhrupad under Pt. Bishnu Acharya, meditate, and train with yoga and boxing. With Abin Acharya I co-founded Manasukh Dhvani.",
  ],
};


export type Faq = { q: string; a: string };

export const faq = {
  eyebrow: "प्रश्न",
  title: "Questions people ask",
  items: [
    {
      q: "Who is Subash Adhikari?",
      a: "A student of Dhrupad vocal music from Nepal, learning under Pt. Bishnu Acharya, and co-founder of Manasukh Dhvani. He practises meditation, yoga and boxing.",
    },
    {
      q: "Is everything really vibration?",
      a: "Physics says everything is in motion, and matter behaves as a wave. That we attract what we vibrate is my belief, held as a musician, not proven science.",
    },
    {
      q: "Where can I learn Dhrupad or Indian classical music in Nepal?",
      a: "Manasukh Dhvani teaches Dhrupad, Khayal, voice, tabla, harmonium and flute, in Nepal and online.",
    },
    {
      q: "Do you offer raga healing or sound healing sessions?",
      a: "Not as therapy. We offer music education and small listening gatherings called Dhvani Baithak.",
    },
  ] satisfies Faq[],
};
