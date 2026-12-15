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
  /** Section on /guides. Defaults to "pricing". */
  group?: GuideGroup;
};

export type GuideGroup = "pricing" | "capital-markets";

export const GUIDE_GROUPS: { id: GuideGroup; title: string; intro: string }[] = [
  {
    id: "pricing",
    title: "Pricing engine",
    intro: "What a mortgage product and pricing engine (PPE) does, what it costs and how to choose one.",
  },
  {
    id: "capital-markets",
    title: "Capital markets",
    intro:
      "Hedging, mandatory execution, pull-through and the components of price, for secondary and capital markets teams.",
  },
];

export function guideGroup(guide: Guide): GuideGroup {
  return guide.group ?? "pricing";
}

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
  {
    path: "/ai-mortgage-pricing",
    title: "AI mortgage pricing",
    description:
      "Where AI helps in a mortgage pricing engine and where it should stay out: plain-words scenario pricing, AI rate sheet reading and guideline search, with every price still traceable.",
    updated: "2026-12-15",
  },
  {
    path: "/correspondent-pricing-engine",
    title: "Correspondent pricing engine",
    description:
      "What correspondent lenders need from a mortgage pricing engine: every investor's sheet live, best execution you can trust, guidelines beside the price and both sides of the trade.",
    updated: "2026-12-15",
  },
  {
    path: "/wholesale-pricing-engine",
    title: "Wholesale and broker pricing engine",
    description:
      "What a wholesale mortgage pricing engine needs for the broker channel: one price stack for retail and wholesale, broker comp, margin brokers never see and exception limits.",
    updated: "2026-12-15",
  },
  {
    path: "/rate-sheet-management",
    title: "Mortgage rate sheet management",
    description:
      "How mortgage rate sheets get into a pricing engine: ingestion from spreadsheets and PDFs, mapping, versions and midday reprices, and how Ratesboard reads and checks every sheet.",
    updated: "2026-12-15",
  },
  {
    path: "/llpa-pricing-rules",
    title: "Loan level price adjustments (LLPAs) and pricing rules",
    description:
      "LLPAs explained: what loan level price adjustments are, how LLPA grids work, how they stack with investor adjustments and margin, and how pricing rules handle them.",
    updated: "2026-12-15",
  },
  {
    path: "/best-execution",
    title: "Mortgage best execution",
    description:
      "Mortgage best execution (best ex) explained: how lenders compare investors on every loan, why adjustments and eligibility decide the winner, and what a pricing engine needs.",
    updated: "2026-12-15",
  },
  {
    path: "/mortgage-pipeline-hedging",
    title: "Mortgage pipeline hedging 101",
    description:
      "How mortgage lenders hedge a locked pipeline: interest rate risk, TBAs, pull-through, coverage, rate shock and mark to market, and how the pricing engine and hedge provider work together.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/margin-leakage",
    title: "Margin leakage in mortgage lending",
    description:
      "Where basis points leak between the price, the lock, the hedge and the sale: concessions, absorbed LLPAs, relocks, float downs, stale prices, pair-offs and missed pay-ups.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/best-efforts-vs-mandatory",
    title: "Best efforts vs. mandatory delivery",
    description:
      "Best efforts and mandatory delivery compared: how each works, the price difference, pair-off risk, who carries fallout and when each makes sense.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/best-efforts-to-mandatory",
    title: "Moving from best efforts to mandatory",
    description:
      "How a mortgage lender moves from best efforts to mandatory delivery: readiness, choosing a hedge provider, running both side by side, and how the pricing engine helps.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/pricing-to-mandatory",
    title: "Pricing to mandatory execution",
    description:
      "Pricing loans off mandatory and TBA execution instead of best efforts sheets, pricing to your hedge provider, auto-locking into the hedge and putting better execution into the price.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/pull-through",
    title: "Pull-through and fallout",
    description:
      "Mortgage pull-through explained: how it is measured, what moves it, why it sets the hedge ratio, and how lock policy affects fallout.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/mortgage-price-components",
    title: "Components of a mortgage price",
    description:
      "Every component behind a mortgage price beyond the rate sheet: guarantee fee, buy-up and buy-down, servicing value, high balance, spec pay-ups, hedge cost and margin.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/spec-pool-pay-ups",
    title: "Spec pool pay-ups",
    description:
      "Specified pool pay-ups explained: which loan traits earn them, how pool allocation captures them, and how to price part of the pay-up back to the borrower.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
  {
    path: "/buy-up-buy-down",
    title: "Buy-up and buy-down grids",
    description:
      "How guarantee fee buy-up and buy-down grids trade ongoing fees against upfront price, how they fit note rates into MBS coupons, and how to choose the best one per loan.",
    updated: "2026-12-15",
    group: "capital-markets",
  },
];

export function guideFor(path: string): Guide {
  const guide = GUIDES.find((g) => g.path === path);
  if (!guide) throw new Error(`No guide for ${path}`);
  return guide;
}
