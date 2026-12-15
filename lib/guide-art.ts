/**
 * Header photos for the guides, in `public/guides/<slug>.webp` (1600x1000).
 * All are stock photos from Unsplash, used under the Unsplash License (free for
 * commercial use). The people in them are models or passers-by, not Ratesboard
 * customers, so never caption them as customers.
 */
export type GuidePhoto = { src: string; alt: string };

const ALT: Record<string, string> = {
  "mortgage-pricing-engine": "A laptop on a desk showing charts and pricing figures.",
  "pricing-engine-cost": "Hands working through statements and a calculator.",
  "choosing-a-pricing-engine": "A team in a conference room listening to a presentation.",
  "ai-mortgage-pricing": "Two colleagues working together at a computer.",
  "rate-sheet-management": "Two people at a desk with laptops, reviewing figures on paper.",
  "correspondent-pricing-engine": "Two people shaking hands across a desk.",
  "wholesale-pricing-engine": "Two colleagues high-fiving at a desk after closing a deal.",
  "llpa-pricing-rules": "A person at a laptop reviewing figures on screen.",
  "best-execution": "A dashboard of charts on a monitor.",
  "mortgage-pipeline-hedging": "Market charts and prices on a trading screen.",
  "margin-leakage": "A hand-drawn chart on paper beside a ruler and pen.",
  "best-efforts-vs-mandatory": "Colleagues talking through a decision at a laptop.",
  "best-efforts-to-mandatory": "A team gathered around a table in an open office.",
  "pricing-to-mandatory": "A price chart of market candles on a dark screen.",
  "pull-through": "A family home with a front porch and a green lawn.",
  "mortgage-price-components": "House keys on a ring beside a small model house.",
  "spec-pool-pay-ups": "A modern house lit up at dusk.",
  "buy-up-buy-down": "A team's desks seen from above, laptops and notes spread out.",
  "guides-index": "A team working on laptops around a shared table.",
};

export function guidePhoto(pathOrSlug: string): GuidePhoto {
  const slug = pathOrSlug.replace(/^\//, "");
  return { src: `/guides/${slug}.webp`, alt: ALT[slug] ?? "" };
}
