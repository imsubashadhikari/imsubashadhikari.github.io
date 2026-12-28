import type { MetadataRoute } from "next";
import { books } from "@/content/books";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...books.map((b) => ({ url: `${site.url}${b.pdf}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
