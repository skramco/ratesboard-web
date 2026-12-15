import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { SITE_PAGES, SITE_URL } from "@/lib/seo";

// Served at /sitemap.xml. Pages come from SITE_PAGES in lib/seo.ts and GUIDES in lib/guides.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = SITE_PAGES.map((page) => ({
    url: page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
  const guides: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${SITE_URL}${guide.path}`,
    lastModified: new Date(`${guide.updated}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: guide.path === "/mortgage-pricing-engine" ? 0.9 : 0.8,
  }));
  return [...pages, ...guides];
}
