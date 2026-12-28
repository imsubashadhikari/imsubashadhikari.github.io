import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Travels from "@/components/sections/Travels";
import Sound from "@/components/sections/Sound";
import Beyond from "@/components/sections/Beyond";
import Manasukh from "@/components/sections/Manasukh";
import Samvad from "@/components/sections/Samvad";
import Practice from "@/components/sections/Practice";
import Library from "@/components/sections/Library";
import Closing from "@/components/sections/Closing";
import { links, manasukhSocial, site } from "@/content/site";
import { manasukh } from "@/content/manasukh";
import { samvad } from "@/content/episodes";
import feed from "@/content/samvad.generated.json";
import { toEpisode } from "@/lib/episodes";
import { media } from "@/content/media";
import { about } from "@/content/about";
import { books } from "@/content/books";

function jsonLd() {
  const portrait = media.portrait ?? media.portraitTanpura;
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    url: site.url,
    ...(portrait && { image: `${site.url}/media/${portrait.id}-${portrait.widths.at(-1)}.webp` }),
    description: about.lede,
    knowsAbout: ["Dhrupad", "Indian classical music", "Raga", "Tanpura", "Meditation", "Yoga", "Nepali culture"],
    nationality: { "@type": "Country", name: "Nepal" },
    sameAs: [links.instagram, links.facebook],
    worksFor: { "@id": `${site.url}/#manasukh` },
  };
  // A page about one person: ProfilePage with the Person as its main entity.
  const profile = {
    "@type": "ProfilePage",
    "@id": `${site.url}/#profile`,
    url: site.url,
    name: site.title,
    description: site.description,
    mainEntity: { "@id": `${site.url}/#person` },
    inLanguage: "en",
  };
  const org = {
    "@type": "MusicSchool" as const,
    "@id": `${site.url}/#manasukh`,
    name: manasukh.name,
    alternateName: manasukh.deva,
    url: links.manasukh,
    logo: `${site.url}/brand/manasukh-dhvani.png`,
    address: { "@type": "PostalAddress", streetAddress: "Na: Tole, Patan", addressLocality: "Lalitpur", addressCountry: "NP" },
    founder: manasukh.founders.map((n) => ({ "@type": "Person", name: n })),
    sameAs: manasukhSocial,
  };
  // Dhvani Samvad is published as YouTube videos: a series of video episodes.
  const eps = feed.items.map(toEpisode);
  const podcast = eps.length
    ? [{
        "@type": "CreativeWorkSeries",
        name: `${samvad.title} (${samvad.deva})`,
        description: samvad.lede,
        url: feed.playlist,
        publisher: { "@id": `${site.url}/#manasukh` },
        hasPart: eps.map((e) => ({
          "@type": "VideoObject",
          name: e.subtitle ? `${e.title} | ${e.subtitle}` : e.title,
          description: e.summary || e.title,
          uploadDate: e.published,
          url: e.url,
          embedUrl: `https://www.youtube.com/embed/${e.id}`,
          thumbnailUrl: `https://i.ytimg.com/vi/${e.id}/hqdefault.jpg`,
        })),
      }]
    : [];
  const ebooks = books.map((b) => ({
    "@type": "Book",
    name: `${b.roman}: ${b.title}`,
    alternateName: b.deva,
    description: b.line,
    author: { "@id": `${site.url}/#person` },
    bookFormat: "https://schema.org/EBook",
    numberOfPages: b.pages,
    inLanguage: "en",
    isAccessibleForFree: true,
    url: `${site.url}${b.pdf}`,
    image: `${site.url}${b.cover(720)}`,
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: ["en", "ne", "hi"] },
      profile,
      person,
      org,
      ...podcast,
      ...ebooks,
    ],
  };
}

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Sound />
        <Beyond />
        <Manasukh />
        <Samvad />
        <Practice />
        <Library />
        <Travels />
        <Faq />
      </main>
      <Closing />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
    </>
  );
}
