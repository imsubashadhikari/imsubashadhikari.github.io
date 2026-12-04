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
    "Manasukh Dhvani was founded by Subash Adhikari and Abin Acharya: two people who sit before the same guru, Pt. Bishnu Acharya, and who felt that what they were receiving should not stop with them.",
    "It is a place to learn Dhrupad and Khayal, voice, tabla, harmonium and flute, in a room in Patan or across a screen from much further away. Lessons begin, as they always have, with the drone and with listening.",
  ],
  pillars: [
    { deva: "संरक्षण", title: "Preserving", text: "Keeping compositions, ways of singing and ways of teaching as they were handed over." },
    { deva: "सिकाइ", title: "Learning", text: "The founders are students first. The school is a continuation of their own lessons." },
    { deva: "बाँड्नु", title: "Sharing", text: "Dhvani Baithak: small gatherings of classical music, close enough to hear breath." },
    { deva: "निर्माण", title: "Building", text: "Patient things: a community of listeners, a daily practice, tools such as Dhvani Riyaz." },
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
