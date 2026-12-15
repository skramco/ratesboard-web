/**
 * Long-form guides that target search terms (see the SEO content plan).
 * Each guide is its own page at `path`. This list feeds /guides, the sitemap
 * and the "More guides" links at the foot of each guide.
 */
export type Guide = {
  path: string;
  /** Page title (h1 and <title>). */
  title: string;
  /** Meta description and the card text on /guides. */
  description: string;
  /** ISO date the content last changed. Shown on the page and used in structured data. */
  updated: string;
};

export const GUIDES: Guide[] = [
  {
    path: "/mortgage-pricing-engine",
    title: "What is a mortgage pricing engine (PPE)?",
    description:
      "A plain guide to mortgage product and pricing engines: what a PPE does, how it turns rate sheets and adjustments into a price, who uses it, and what to look for.",
    updated: "2026-12-15",
  },
  {
    path: "/pricing-engine-cost",
    title: "How much does a mortgage pricing engine cost?",
    description:
      "How mortgage PPE vendors charge, the costs that hide outside the license, and worked examples of Ratesboard's published price of 0.5 bp of locked volume.",
    updated: "2026-12-15",
  },
  {
    path: "/choosing-a-pricing-engine",
    title: "How to choose a mortgage pricing engine",
    description:
      "A buyer's checklist for choosing a mortgage product and pricing engine (PPE): the questions to ask every vendor and how to run a side by side pricing test.",
    updated: "2026-12-15",
  },
];

export function guideFor(path: string): Guide {
  const guide = GUIDES.find((g) => g.path === path);
  if (!guide) throw new Error(`No guide for ${path}`);
  return guide;
}
