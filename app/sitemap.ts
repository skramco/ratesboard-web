import type { MetadataRoute } from "next";
import { SITE_PAGES, SITE_URL } from "@/lib/seo";

// Served at /sitemap.xml. Pages come from SITE_PAGES in lib/seo.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return SITE_PAGES.map((page) => ({
    url: page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
