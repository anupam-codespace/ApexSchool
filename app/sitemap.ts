import { MetadataRoute } from "next";
import { SCHOOL_CONFIG } from "@/config/school";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${SCHOOL_CONFIG.domain}`;

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
