import { siteConfig } from "@/config/site";
import type { MetadataRoute } from "next";

/**
 * Generates the XML sitemap for the primary canonical URL of praveenyadav.in.
 * Placeholder routes (/portfolio, /blog) are excluded until their dedicated
 * subdomains launch, each with its own sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
