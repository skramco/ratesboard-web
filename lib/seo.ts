import type { Metadata } from "next";
import { CONTACT_EMAIL, KNOWE_URL } from "@/lib/constants";

export const SITE_URL = "https://ratesboard.com";
export const SITE_NAME = "Ratesboard";
export const OG_IMAGE = {
  url: "/brand/ratesboard-og.png",
  width: 1200,
  height: 630,
  alt: "Ratesboard",
};

/**
 * Every public page except guides, for the sitemap. Add new pages here.
 * Guides are listed in lib/guides.ts and added to the sitemap from there.
 * Priority and change frequency are hints to search engines, nothing more.
 */
export const SITE_PAGES: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/platform", priority: 0.9, changeFrequency: "monthly" },
  { path: "/lock-desk", priority: 0.9, changeFrequency: "monthly" },
  { path: "/lock-policy", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/investors", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

type PageMetadataInput = {
  /** Short page title. The layout template adds " · Ratesboard". */
  title: string;
  description: string;
  path: string;
  /** Title for link previews (LinkedIn, Slack, X). Defaults to "<title> | Ratesboard". */
  shareTitle?: string;
};

/**
 * Title, description, canonical URL and link-preview tags for one page.
 * Without this, every page's link preview reuses the homepage's title and URL.
 */
export function pageMetadata({ title, description, path, shareTitle }: PageMetadataInput): Metadata {
  const ogTitle = shareTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      title: ogTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Structured data for search engines: who publishes the site, and the site itself. */
export const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/ratesboard-icon-color-512.png`,
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        url: `${SITE_URL}/contact`,
      },
      parentOrganization: {
        "@type": "Organization",
        name: "Knowe LLC",
        url: KNOWE_URL,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      alternateName: "Ratesboard mortgage pricing engine",
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Mortgage pricing engine and lock desk. A product and pricing engine (PPE) that shows every basis point in the final price, with AI scenario pricing, lock policy and lock desk workflows.",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
