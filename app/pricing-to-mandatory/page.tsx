import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { HedgeFlowDiagram } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/pricing-to-mandatory");

export const metadata: Metadata = pageMetadata({
  title: "Pricing to mandatory execution",
  description: guide.description,
  path: guide.path,
  shareTitle: "Pricing to mandatory execution: put better execution in the price | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What does pricing to mandatory mean?",
    a: "It means building the loan officer's rate stack from the execution the lender expects on mandatory delivery, such as TBA prices plus pay-ups and servicing value, instead of from best efforts rate sheets.",
  },
  {
    q: "Why price off mandatory if you already sell mandatory?",
    a: "Many lenders sell mandatory but still quote off best efforts sheets. The better execution then shows up only after the sale, so it never helps win a loan. Pricing to mandatory puts it in the quote where you choose.",
  },
  {
    q: "Does Ratesboard price to mandatory today?",
    a: "Not yet. Pricing off mandatory and TBA execution, pricing to your hedge provider and auto-locking into the hedge are coming soon, designed to work alongside independent hedge providers.",
  },
];

export default function PricingToMandatoryPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Many lenders sell on mandatory but still price off best efforts sheets. The better execution arrives after the sale, when it can no longer win a loan. Here is how pricing to mandatory closes that gap."
      faqs={faqs}
    >
      <h2>The gap</h2>
      <p>
        A lender that moves to <Link href="/best-efforts-vs-mandatory">mandatory delivery</Link>{" "}
        earns more on each loan. But if its loan officers still quote off best efforts sheets, the
        extra value appears only as gain on sale after the fact. It cannot be used to win a
        competitive loan, and it cannot be checked against what the loan was supposed to earn. That
        is <Link href="/margin-leakage">leakage</Link> in both directions: deals lost for lack of
        price, and margin nobody can trace.
      </p>

      <h2>What pricing to mandatory means</h2>
      <p>
        The rate stack is built from the execution the lender expects to get. For agency loans that
        starts with TBA prices for the right coupon and settlement, then adds the components that
        apply to this loan:
      </p>
      <ul>
        <li>
          <Link href="/buy-up-buy-down">Buy-up or buy-down</Link> to fit the note rate to a coupon
        </li>
        <li>Servicing value, released or retained</li>
        <li>
          <Link href="/spec-pool-pay-ups">Spec pool pay-ups</Link> for loans with pay-up traits
        </li>
        <li>
          <Link href="/llpa-pricing-rules">LLPAs</Link> and guarantee fee
        </li>
        <li>Hedge cost and expected fallout for the lock period</li>
        <li>Your margin, by channel, branch, product or loan officer</li>
      </ul>
      <p>
        The result is a price that reflects the lender&apos;s real execution, with every component
        on its own line. See{" "}
        <Link href="/mortgage-price-components">components of a mortgage price</Link>.
      </p>

      <HedgeFlowDiagram />

      <h2>Pricing to the hedge provider</h2>
      <p>
        The hedge advisor already watches the market prices the lender trades at. When the pricing
        engine prices off those same prices, the loan officer&apos;s quote, the lock desk&apos;s
        margin and the hedge position all start from one number. The head of capital markets stops
        reconciling two systems.
      </p>

      <h2>Auto-locking into the hedge</h2>
      <p>
        In volatile markets, the minutes between a lock and the hedge are risk. When a lock is sent
        to the hedge provider the moment it is confirmed, with every later change and fallout, the
        position stays current and coverage never drifts unseen.
      </p>

      <h2>What stays the same</h2>
      <p>
        The hedge advisor still models pull-through, sizes the hedge, executes trades and runs mark
        to market. Pricing to mandatory does not replace that work. It feeds it better data and puts
        its results in the price.
      </p>

      <HedgeRoadmap only={[0, 1, 2, 3, 4, 7, 8]} />

      <h2>Available today</h2>
      <p>
        Ratesboard already prices every investor you sell to line by line, shows margin against
        target on every lock, and puts investor base price, hedge cost and expected pickups on the
        lock desk&apos;s sell side. See the <Link href="/lock-desk">lock desk</Link>.
      </p>
    </GuideArticle>
  );
}
