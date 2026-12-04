/**
 * Site-wide content. Every visible string on the site lives in /src/content,
 * so the words can be edited without touching any component.
 */

export const site = {
  name: "Subash Adhikari",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://subashadhikari111.com.np",
  introLine: "An exploration of sound, silence and everything in between.",
  signature: "Less noise. More life.",
  title: "Subash Adhikari | Dhrupad Vocal Music, Raga & Meditation in Nepal",
  description:
    "Subash Adhikari is learning Dhrupad vocal music in Nepal under Pt. Bishnu Acharya. Notes on raga and attentive listening, meditation, movement and intentional living.",
  location: "Patan, Lalitpur, Nepal",
  /** Contact address shown in the closing section. */
  email: "imsubashadhikari@gmail.com",
};

/** Subash Adhikari's own social profiles. */
export const links = {
  instagram: "https://www.instagram.com/imsubashadhikari/",
  facebook: "https://www.facebook.com/subash.adhikari.213953/",
  whatsapp: "https://wa.me/9779803712668",
  /** Manasukh Dhvani: the school's website and the channel where Dhvani Samvad is published. */
  manasukh: "https://manasukhdhvani.com/",
  youtube: "https://www.youtube.com/@manasukhdhvani",
};

/** Manasukh Dhvani's own accounts, used only in its structured data. */
export const manasukhSocial = [
  "https://www.youtube.com/@manasukhdhvani",
  "https://www.instagram.com/manasukhdhvani/",
  "https://www.facebook.com/profile.php?id=61573083116127",
  "https://www.tiktok.com/@manasukhdhvani",
];

/** Navigation: the id must match a section id on the page. */
export const nav = [
  { id: "about", label: "About", deva: "परिचय" },
  { id: "sur", label: "The Sound", deva: "नाद" },
  { id: "journey", label: "Dhrupad Journey", deva: "यात्रा" },
  { id: "raga", label: "Raga & Wellbeing", deva: "राग" },
  { id: "beyond", label: "Beyond What We Hear", deva: "मौन" },
  { id: "manasukh", label: "Manasukh Dhvani", deva: "मनसुख ध्वनि" },
  { id: "samvad", label: "Dhvani Samvad", deva: "ध्वनि संवाद" },
  { id: "practice", label: "The Quiet Practice", deva: "साधना" },
  { id: "travels", label: "Travels", deva: "भ्रमण" },
  { id: "questions", label: "Questions", deva: "प्रश्न" },
  { id: "conversation", label: "Write", deva: "पत्र" },
];

/** Seven swaras, used by the loader and the tanpura sequence. */
export const swaras = [
  { deva: "सा", latin: "Sa" },
  { deva: "रे", latin: "Re" },
  { deva: "ग", latin: "Ga" },
  { deva: "म", latin: "Ma" },
  { deva: "प", latin: "Pa" },
  { deva: "ध", latin: "Dha" },
  { deva: "नि", latin: "Ni" },
];
