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
  lede: "A student of Dhrupad vocal music from Nepal, and someone trying to live a little more attentively.",
  paragraphs: [
    "I'm Subash Adhikari. Most of my days are organised around a few practices: learning Dhrupad, sitting in meditation, training the body through yoga and boxing, and getting out into nature whenever I can. None of them feel finished. I share them here as someone still learning, not as an authority on any of them.",
    "My musical training began with Khayal. Since 2079 BS I have been learning Dhrupad under Pt. Bishnu Acharya, in the guru–shishya way. Dhrupad is one of the oldest surviving forms of Indian classical music: slow, spacious, and built on long, attentive listening. Daily riyaz with the tanpura is the centre of my practice.",
    "Alongside the music, I'm interested in what attentive listening does to the rest of life: how raga, meditation and simple routines can make an ordinary day feel less hurried. I lean towards a rational, questioning kind of spirituality, one that values observation and honest reflection over belief.",
    "With Abin Acharya I co-founded Manasukh Dhvani, a place for learning Indian classical music in Nepal and online. Through Dhvani Samvad we sit down with musicians and thoughtful people to talk about practice, learning and life.",
  ],
};

export const raga = {
  eyebrow: "IV · राग",
  title: "Raga, listening and wellbeing",
  lede: "In Indian classical music a raga is more than a melody. It is also a way of training attention. This is how I think about the connection between ragas and wellbeing, and where its limits are.",
  columns: [
    {
      title: "Raga-based education",
      text: "Learning a raga means learning to hear: recognising its swaras, its characteristic phrases, the way it moves up and down, the time of day it belongs to. At Manasukh Dhvani that education happens through Dhrupad, Khayal and voice training, always beginning with the drone.",
    },
    {
      title: "Contemplative listening",
      text: "Sitting with a raga slowly, through the wordless alap and against a steady tanpura, asks for the same quality of attention as meditation. Many people, me included, find this kind of listening calming and clarifying. That is personal experience, and I describe it as such.",
    },
    {
      title: "What the evidence says",
      text: "Research on music and wellbeing suggests that listening to and making music can help many people manage stress and mood. Claims that particular ragas cure illnesses or treat medical conditions are not established by reliable evidence, and I don't make them.",
    },
  ],
  note: "People sometimes search for raga healing or sound healing in Nepal. I'm not a licensed therapist, music therapist or certified sound healer. What I share is music education and contemplative listening, not therapy or medical treatment. For health concerns, please see a qualified professional.",
};

export type Faq = { q: string; a: string };

export const faq = {
  eyebrow: "प्रश्न",
  title: "Questions people ask",
  items: [
    {
      q: "Who is Subash Adhikari?",
      a: "Subash Adhikari is a student of Dhrupad vocal music from Nepal, learning under Pt. Bishnu Acharya. He co-founded Manasukh Dhvani, a space for Indian classical music education, with Abin Acharya. He also practises meditation, yoga and boxing, and writes about attentive listening and intentional living.",
    },
    {
      q: "What is Dhrupad?",
      a: "Dhrupad is one of the oldest surviving forms of Indian classical music. A performance usually opens with a long, wordless alap that unfolds a raga slowly, followed by a composition accompanied by the pakhawaj. It is known for its depth, restraint and emphasis on pure tone.",
    },
    {
      q: "Where can I learn Dhrupad or Indian classical music in Nepal?",
      a: "Manasukh Dhvani offers classes in Dhrupad, Khayal, voice, tabla, harmonium and flute, in person in Nepal and online. You can find details on the Manasukh Dhvani website or send a message on WhatsApp.",
    },
    {
      q: "Do you offer raga healing or sound healing sessions?",
      a: "Not as therapy. Through Manasukh Dhvani we offer music education and small listening gatherings called Dhvani Baithak. Many people find attentive listening calming, but it is not a medical treatment, and I am not a licensed therapist or certified sound healer.",
    },
    {
      q: "Is raga music good for meditation?",
      a: "Many people find slow, drone-based music like Dhrupad alap helpful for settling attention, and I use it that way myself. Whether it helps you is personal; the simplest way to find out is to listen quietly, without doing anything else, for ten minutes.",
    },
  ] satisfies Faq[],
};
