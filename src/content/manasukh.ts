/**
 * Manasukh Dhvani. Facts here are taken from manasukhdhvani.com.
 *
 * Photographs come from /Resources via the slots in ./media.ts.
 * Plates without a photo are simply not shown.
 */
import type { Slot } from "./media";

export type Plate = {
  slot: Slot;
  caption: string;
};

export const manasukh = {
  eyebrow: "VI · मनसुख ध्वनि",
  name: "Manasukh Dhvani",
  deva: "मनसुख ध्वनि",
  place: "Na: Tole, Patan, Lalitpur",
  founders: ["Subash Adhikari", "Abin Acharya"],
  opening:
    "A house for a tradition that has always been passed from one person to another, in a room, by ear.",
  body: [
    "Founded by Subash Adhikari and Abin Acharya, students of the same guru, Pt. Bishnu Acharya. Dhrupad, Khayal, voice, tabla, harmonium and flute, in person in Nepal or online.",
  ],
  pillars: [
    { deva: "संरक्षण", title: "Preserving", text: "Compositions and ways of teaching, kept as they were handed over." },
    { deva: "सिकाइ", title: "Learning", text: "The founders are students first." },
    { deva: "बाँड्नु", title: "Sharing", text: "Dhvani Baithak: small evenings of listening." },
    { deva: "निर्माण", title: "Building", text: "A community of listeners, and tools like Dhvani Riyaz." },
  ],
  plates: [
    { slot: "classroom", caption: "A lesson begins with the drone." },
    { slot: "pakhawaj", caption: "The pakhawaj, waiting." },
    { slot: "baithak", caption: "Dhvani Baithak, an evening of listening." },
    { slot: "gathering", caption: "" },
    { slot: "abin", caption: "Abin Acharya, with whom it began." },
  ] satisfies Plate[],
  cta: { label: "Visit Manasukh Dhvani", href: "https://manasukhdhvani.com/" },
};
