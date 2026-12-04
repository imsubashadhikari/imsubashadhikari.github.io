/** "The Quiet Practice": everyday life, shown rather than explained. */

export type Moment = {
  time: string;
  line: string;
  /** Photo slot from ./media.ts. Moments without a photo are shown as words only. */
  slot?: import("./media").Slot;
};

export const practice = {
  eyebrow: "VIII · साधना",
  title: "The Quiet Practice",
  lede: "Quality of life is mostly built from ordinary days. Nothing here is a method, just the shape most of mine take.",
  moments: [
    { time: "Dawn", line: "Before the house wakes, the light arrives first." },
    { time: "Dawn", line: "Sitting in meditation, without trying to arrive anywhere." },
    { time: "Morning", line: "Yoga, slowly, to wake the body before the voice." },
    { time: "Morning", line: "Riyaz. The tanpura, tuned and waiting.", slot: "tanpuraRest" },
    { time: "Midday", line: "A simple vegetarian meal, eaten slowly, without a screen." },
    { time: "Evening", line: "Boxing: breath, timing, and staying present when it gets hard." },
    { time: "Night", line: "A notebook for what does not fit anywhere else." },
    { time: "Away", line: "Trekking when I can. Hills that were here long before any of this.", slot: "landscape" },
  ] satisfies Moment[],
  closing: ["Consistency is quieter than inspiration.", "Less noise. More life."],
};

export const closing = {
  eyebrow: "पत्र",
  title: "If something here stayed with you,",
  titleEnd: "write. Conversations are always welcome.",
};
