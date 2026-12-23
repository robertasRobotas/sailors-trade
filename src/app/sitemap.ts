import type { MetadataRoute } from "next";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/widgets"), changeFrequency: "weekly", priority: 0.9 },
    ...CATEGORIES.map((c) => ({ url: absoluteUrl(categoryPath(c)), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
