/** The Musical World: the tanpura sequence and the horizontal journey. */

export const sound = {
  eyebrow: "II · नाद",
  title: "Everything begins with a single sustained sound.",
  lines: [
    "Four strings: Pa, Sa, Sa, and the low Sa.",
    "Tuned true, they make each other ring.",
  ],
  resonance:
    "Pluck one string, and the others answer. Everything tuned alike does.",
};

export type JourneyPanel = {
  id: string;
  index: string;
  deva: string;
  title: string;
  body: string;
  /** Which illustration to draw in the panel. */
  art: "tanpura" | "lineage" | "riyaz" | "alap" | "pakhawaj" | "baithak";
};

export const journey = {
  eyebrow: "III · यात्रा",
  title: "Six rooms of a Dhrupad practice",
  hint: "Scroll to walk through",
  panels: [
    {
      id: "sur",
      index: "01",
      deva: "सुर",
      title: "The drone",
      body: "Before any raga, tuning. Listening until the strings agree. It is the first part of the music.",
      art: "tanpura",
    },
    {
      id: "guru",
      index: "02",
      deva: "गुरु",
      title: "Sitting before a teacher",
      body: "Dhrupad under Pt. Bishnu Acharya since 2079 BS, in a lineage from the late Pt. Bidur Mallik of Darbhanga. Before that, Khayal.",
      art: "lineage",
    },
    {
      id: "riyaz",
      index: "03",
      deva: "रियाज़",
      title: "Riyaz",
      body: "Mornings. Long notes held against the drone, again and again. Tuning the voice, and the self.",
      art: "riyaz",
    },
    {
      id: "alap",
      index: "04",
      deva: "आलाप",
      title: "The unfolding",
      body: "No words, no rhythm. A raga revealed one swara at a time, from the depths upward.",
      art: "alap",
    },
    {
      id: "pakhawaj",
      index: "05",
      deva: "पखावज",
      title: "Twelve beats of wood and skin",
      body: "Chautal: twelve beats of wood and skin. It gives the voice ground to stand on.",
      art: "pakhawaj",
    },
    {
      id: "baithak",
      index: "06",
      deva: "बैठक",
      title: "Close enough to hear breath",
      body: "Small rooms, listeners close enough to hear breath. Dhvani Baithak keeps that alive.",
      art: "baithak",
    },
  ] satisfies JourneyPanel[],
  /** Chautal theka, shown in the pakhawaj panel. */
  chautal: {
    bols: ["धा", "धा", "दिं", "ता", "किट", "धा", "दिं", "ता", "तिट", "कत", "गदि", "गन"],
    markers: ["×", "", "0", "", "2", "", "0", "", "3", "", "4", ""],
  },
};
