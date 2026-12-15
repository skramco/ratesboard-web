import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { ExecutionCompareDiagram, HedgeFlowDiagram } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/best-efforts-to-mandatory");

export const metadata: Metadata = pageMetadata({
  title: "Moving from best efforts to mandatory",
  description: guide.description,
  path: guide.path,
  shareTitle: "How to move from best efforts to mandatory delivery | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "When is a lender ready for mandatory delivery?",
    a: "When it has steady volume, enough capital and warehouse capacity to hold loans and absorb hedge swings, investor and agency approvals, reliable pull-through history, and lock policy that is enforced. A hedge advisor can assess readiness.",
  },
  {
    q: "Do you need a hedge provider to go mandatory?",
    a: "Most lenders that move to mandatory work with an independent hedge advisor, who models pull-through, sizes the hedge, executes TBA trades and runs mark to market. Some large lenders build that capability in house.",
  },
  {
    q: "Can a lender run best efforts and mandatory at the same time?",
    a: "Yes, and most start that way: a share of loans or certain products go mandatory while the rest stay best efforts, and the share grows as the team builds confidence.",
  },
];

export default function BestEffortsToMandatoryPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Moving to mandatory delivery is how growing lenders keep more of each loan's value. It is also where the pricing engine, the lock desk and the hedge provider have to start working as one."
      faqs={faqs}
    >
      <h2>Why lenders make the move</h2>
      <p>
        On <Link href="/best-efforts-vs-mandatory">best efforts</Link>, the investor charges for
        carrying rate and fallout risk. Moving to mandatory lets the lender keep that value, choose
        how it sells, and capture execution such as{" "}
        <Link href="/spec-pool-pay-ups">spec pay-ups</Link>. The price of admission is managing the
        risk well.
      </p>

      <h2>Are you ready?</h2>
      <ul>
        <li>
          <strong>Volume:</strong> enough steady locks to fill TBA and loan sale commitments.
        </li>
        <li>
          <strong>Capital and warehouse:</strong> room to hold loans and absorb hedge margin calls
          and mark to market swings.
        </li>
        <li>
          <strong>Approvals:</strong> investor and agency approvals for the ways you plan to sell.
        </li>
        <li>
          <strong>Data:</strong> clean lock history with status changes, so{" "}
          <Link href="/pull-through">pull-through</Link> can be modeled.
        </li>
        <li>
          <strong>Lock discipline:</strong> a <Link href="/lock-policy">lock policy</Link> that is
          enforced, with relocks, extensions and float downs priced at their cost.
        </li>
        <li>
          <strong>People:</strong> someone who owns the position every day, working with an advisor.
        </li>
      </ul>

      <ExecutionCompareDiagram />

      <h2>Step by step</h2>
      <ol>
        <li>
          <strong>Choose a hedge advisor.</strong> Independent hedge providers model pull-through,
          size and execute the hedge, run daily mark to market and advise on loan sales. Ask how
          they get lock data from your pricing engine.
        </li>
        <li>
          <strong>Clean up lock data.</strong> Every lock, change, extension and fallout needs to
          reach the hedge accurately and on time.
        </li>
        <li>
          <strong>Tighten lock policy.</strong> Price relocks, extensions and float downs. Stop
          locks on stale prices.
        </li>
        <li>
          <strong>Start with a slice.</strong> Move one product or a share of volume to mandatory
          and keep the rest best efforts. Compare execution loan by loan.
        </li>
        <li>
          <strong>Put the better execution into the price.</strong> Once mandatory pays more, let it
          show in the loan officer&apos;s price where you compete. See{" "}
          <Link href="/pricing-to-mandatory">pricing to mandatory execution</Link>.
        </li>
        <li>
          <strong>Watch leakage.</strong> Track margin against target on every lock and pair-off
          costs every month. See <Link href="/margin-leakage">margin leakage</Link>.
        </li>
      </ol>

      <HedgeFlowDiagram />

      <h2>How the pricing engine helps</h2>
      <p>
        The pricing engine is where every lock begins, so it decides how clean the hedge&apos;s data
        is and how much of the better execution reaches the borrower. Ratesboard already gives the
        lock desk margin against target on every lock, review triggers for market moves and investor
        holds, approval chains for concessions, a lock policy by channel, and the investor sell side
        on one screen.
      </p>

      <HedgeRoadmap only={[0, 1, 2, 3]} />
    </GuideArticle>
  );
}
