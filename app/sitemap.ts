import type { MetadataRoute } from "next";
import { industries } from "@/data/industries";

const BASE_URL = "https://nippo-generator.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const industryPages = industries.map((ind) => ({
    url: `${BASE_URL}/reports/${ind.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/reports`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...industryPages,
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
