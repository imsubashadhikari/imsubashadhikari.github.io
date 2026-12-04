/** The Musical World: the tanpura sequence and the horizontal journey. */

export const sound = {
  eyebrow: "II · नाद",
  title: "Everything begins with a single sustained sound.",
  lines: [
    "Four strings. Pa, Sa, Sa, and the low Sa beneath them.",
    "Plucked in a slow circle, they never quite stop.",
    "Each note sung afterwards is only a conversation with this one.",
  ],
  resonance:
    "Listen closely to a tanpura and it is not one sound but many: overtones rising off the bridge, a soft buzz where the string brushes the jawari, the hum the gourd keeps after the finger has moved on.",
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
      body: "Before any raga, there is tuning. Turning the pegs, sliding the beads, listening until the strings agree with each other. Some mornings this alone takes a long time. It is not a delay before the music; it is the first part of it.",
      art: "tanpura",
    },
    {
      id: "guru",
      index: "02",
      deva: "गुरु",
      title: "Sitting before a teacher",
      body: "Since 2079 BS, Dhrupad under Pt. Bishnu Acharya, whose own learning came in the guru–shishya way from the late Pt. Bidur Mallik of the Darbhanga tradition. Before that, years with Khayal, learnt from Chandan Kumar Shrestha and among musicians of the Gwalior gharana. A lineage is not something one owns. One sits inside it, and listens.",
      art: "lineage",
    },
    {
      id: "riyaz",
      index: "03",
      deva: "रियाज़",
      title: "Riyaz",
      body: "Mostly mornings. Long notes held against the drone, the low kharaj, the same patterns again and again. Nothing about it is dramatic. Its value only shows itself slowly, if at all, and only to those who keep returning.",
      art: "riyaz",
    },
    {
      id: "alap",
      index: "04",
      deva: "आलाप",
      title: "The unfolding",
      body: "Dhrupad opens without words and without rhythm. On syllables (nom, tom, re, na) a raga is revealed one swara at a time, from the lowest register upward, as if a room were being lit one lamp after another.",
      art: "alap",
    },
    {
      id: "pakhawaj",
      index: "05",
      deva: "पखावज",
      title: "Twelve beats of wood and skin",
      body: "When the composition arrives, the pakhawaj arrives with it. Chautal, twelve beats in six divisions. It does not decorate the voice; it gives the voice ground to stand on.",
      art: "pakhawaj",
    },
    {
      id: "baithak",
      index: "06",
      deva: "बैठक",
      title: "Close enough to hear breath",
      body: "This music was made for small rooms: listeners on the floor, the singer close enough that you hear the breath before the note. Dhvani Baithak gatherings try to keep that closeness alive.",
      art: "baithak",
    },
  ] satisfies JourneyPanel[],
  /** Chautal theka, shown in the pakhawaj panel. */
  chautal: {
    bols: ["धा", "धा", "दिं", "ता", "किट", "धा", "दिं", "ता", "तिट", "कत", "गदि", "गन"],
    markers: ["×", "", "0", "", "2", "", "0", "", "3", "", "4", ""],
  },
};
