import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Intro from "@/components/Intro";
import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import StringMotif from "@/components/StringMotif";
import ToneController from "@/components/ToneController";
import { site } from "@/content/site";

// Fonts are bundled with the site (src/fonts, SIL Open Font License): no request to
// Google at build time or in the visitor's browser. next/font still preloads them and
// generates size-matched fallbacks, so nothing shifts while they load.
const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-300-italic.woff2", weight: "300", style: "italic" },
    { path: "../fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
const tiro = localFont({
  src: [{ path: "../fonts/tiro-devanagari-hindi-devanagari-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-tiro",
  display: "swap",
  fallback: ["Kohinoor Devanagari", "Noto Serif Devanagari", "serif"],
});
// small labels only: no need to block the first paint on it
const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  keywords: ["Subash Adhikari", "Dhrupad vocal music in Nepal", "Dhrupad", "raga and meditation", "raga-based education", "Indian classical music in Nepal", "meditation in Nepal", "intentional living", "Manasukh Dhvani", "Dhvani Samvad", "Pt. Bishnu Acharya"],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
    alternateLocale: ["ne_NP", "hi_IN"],
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Subash Adhikari: Dhrupad, raga, meditation. Less noise. More life." }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4ede3",
  width: "device-width",
  initialScale: 1,
};

/** Runs before first paint: skip the opening for this session if already seen. */
const introScript = `try{if(sessionStorage.getItem("sa-intro-seen"))document.documentElement.setAttribute("data-intro-seen","")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${tiro.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`#intro{display:none!important}html.intro-open{overflow:auto}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll />
        <ToneController />
        <Cursor />
        <MotionProvider>
          <Intro />
          <Nav />
          <StringMotif />
          <div id="site">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
