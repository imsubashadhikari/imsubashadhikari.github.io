/**
 * About Subash Adhikari, Raga & wellbeing, and common questions.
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
  lede: "A student of Dhrupad from Nepal, tuning a life one practice at a time.",
  paragraphs: [
    "I'm Subash Adhikari. I learn Dhrupad under Pt. Bishnu Acharya, sit in meditation, train with yoga and boxing, and walk in the hills when I can. Still learning, all of it.",
    "With Abin Acharya I co-founded Manasukh Dhvani, for learning Indian classical music in Nepal and online. Through Dhvani Samvad we talk with people tuned to music.",
  ],
};

export const raga = {
  eyebrow: "IV · राग",
  title: "Raga, listening and wellbeing",
  lede: "A raga is a set of frequencies the mind learns to rest in.",
  columns: [
    {
      title: "Raga-based education",
      text: "Learning to hear: swaras, phrases, the time of day a raga belongs to.",
    },
    {
      title: "Contemplative listening",
      text: "A slow alap against the drone asks the attention of meditation. Many find it calming; I do.",
    },
    {
      title: "What the evidence says",
      text: "Music can ease stress for many people. No raga cures illness, and I don't claim one does.",
    },
  ],
  note: "I'm not a therapist or certified sound healer. This is music education and listening, not treatment.",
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
      q: "What is Dhrupad?",
      a: "One of the oldest forms of Indian classical music: a slow, wordless alap, then a composition with the pakhawaj.",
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
