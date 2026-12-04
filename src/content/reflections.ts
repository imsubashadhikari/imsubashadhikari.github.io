/** "Beyond What We Hear": short reflections, written as notes rather than lessons. */

export type Reflection = {
  pair: [string, string];
  body: string;
  /** A question left open, rather than an answer. */
  question?: string;
};

export const beyond = {
  eyebrow: "V · मौन",
  title: "Beyond What We Hear",
  lede: "Notes kept over some years of listening. They are not conclusions, only places where the attention keeps returning.",
  reflections: [
    {
      pair: ["Sound", "Silence"],
      body: "The tanpura never stops, and after a while you begin to hear what it surrounds. A quiet the drone makes room for. I am still learning to listen for it.",
      question: "Is silence the absence of sound, or what sound is resting on?",
    },
    {
      pair: ["Attention", "Distraction"],
      body: "Holding one note for a long time is harder than it sounds. The mind leaves many times. Most mornings, riyaz is mainly noticing that it has left, and gently bringing it back.",
    },
    {
      pair: ["Discipline", "Freedom"],
      body: "The same phrase, sung again and again, until it stops being a phrase. Somewhere in the repetition a small freedom appears. Not the freedom to do anything, but the freedom to stop forcing.",
      question: "What becomes possible only after the hundredth time?",
    },
    {
      pair: ["Desire", "Contentment"],
      body: "There is always another raga to learn, another voice to compare oneself with. Some days the Sa alone is enough. Those tend to be the better days.",
    },
    {
      pair: ["Simplicity", "Fulfilment"],
      body: "Fewer things in the room, fewer things in the day. It has not made life smaller. If anything, there is more space to notice what is already here.",
    },
    {
      pair: ["Music", "Everyday life"],
      body: "The way one tunes a string, patiently, by ear, coming back to it again, is not so different from the way one tunes a day.",
      question: "Where does practice end, and the rest of life begin?",
    },
  ] satisfies Reflection[],
};
