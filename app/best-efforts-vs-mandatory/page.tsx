import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { ExecutionCompareDiagram } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/best-efforts-vs-mandatory");

export const metadata: Metadata = pageMetadata({
  title: "Best efforts vs. mandatory delivery",
  description: guide.description,
  path: guide.path,
  shareTitle: "Best efforts vs. mandatory delivery, explained | Ratesboard",
});

const rows = [
  {
    topic: "Commitment",
    be: "Deliver the loan if it closes",
    mand: "Deliver an agreed amount by a date, whether or not each loan closes",
  },
  {
    topic: "If a loan falls out",
    be: "No cost to the lender",
    mand: "Fill the commitment with other loans or pay a pair-off fee",
  },
  {
    topic: "Interest rate risk",
    be: "Investor carries it from the lock",
    mand: "Lender carries it and hedges it",
  },
  {
    topic: "Price",
    be: "Lower: the investor prices in the cost of fallout and hedging",
    mand: "Higher: the lender keeps that value",
  },
  {
    topic: "What it takes",
    be: "Investor approvals and a pricing engine",
    mand: "Capital, warehouse lines, pull-through data, a hedge provider and tight lock discipline",
  },
  {
    topic: "Ways to sell",
    be: "Loan by loan to the investor that locked it",
    mand: "Bulk bids, flow, agency cash window or MBS, with AOTs or pair-offs on the hedge",
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What is best efforts delivery?",
    a: "The lender locks each loan with an investor at the same time it locks the borrower, and delivers the loan only if it closes. If the loan falls out, there is no penalty. The investor carries the rate and fallout risk and prices it in.",
  },
  {
    q: "What is mandatory delivery?",
    a: "The lender commits to deliver a set amount of loans at a set price by a set date. If it delivers less, it pays a pair-off fee based on how the market moved. Lenders on mandatory hedge their pipeline so the pair-off and the rate risk are covered.",
  },
  {
    q: "Is mandatory always better?",
    a: "Mandatory usually pays a better price, but only a lender with the capital, volume, pull-through data and discipline to manage the risk keeps that gain. Poor hedging or loose lock policy can give it all back.",
  },
];

export default function BestEffortsVsMandatoryPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Best efforts and mandatory are the two ways a lender sells its loans. The difference decides who carries interest rate risk, who pays for fallout, and how much of the price the lender keeps."
      faqs={faqs}
    >
      <h2>The short answer</h2>
      <p>
        On <strong>best efforts</strong>, the lender delivers a loan only if it closes, and the
        investor carries the risk. On <strong>mandatory</strong>, the lender commits to deliver,
        keeps the risk, hedges it, and earns a better price for doing so. Many lenders start on best
        efforts and move to mandatory as volume and capital grow.
      </p>

      <h2>Side by side</h2>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col">Best efforts</th>
              <th scope="col">Mandatory</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.topic}>
                <td>
                  <strong>{r.topic}</strong>
                </td>
                <td>{r.be}</td>
                <td>{r.mand}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ExecutionCompareDiagram />

      <h2>Where the extra price comes from</h2>
      <p>
        A best efforts investor takes on two risks: rates moving before the loan closes, and the
        loan not closing at all. It hedges those risks itself and charges for them in the best
        efforts price. A lender on mandatory takes those risks back and keeps the difference, along
        with the ability to choose how and to whom it sells: bulk, flow, agency cash window or its
        own MBS pools, where <Link href="/spec-pool-pay-ups">spec pay-ups</Link> and{" "}
        <Link href="/buy-up-buy-down">buy-up and buy-down</Link> choices add more.
      </p>

      <h2>Where it goes wrong</h2>
      <ul>
        <li>
          <strong>Pull-through misjudged.</strong> Hedging more loans than close means pair-off
          costs. See <Link href="/pull-through">pull-through and fallout</Link>.
        </li>
        <li>
          <strong>Loose lock policy.</strong> Free relocks, extensions and float downs move the
          hedge and nobody pays for it.
        </li>
        <li>
          <strong>Systems that do not talk.</strong> Locks re-keyed into the hedge system late or
          wrong.
        </li>
        <li>
          <strong>Better execution not in the price.</strong> The lender earns more on sale but loan
          officers still quote off best efforts sheets, so the gain never wins a deal.
        </li>
      </ul>
      <p>
        These are all forms of <Link href="/margin-leakage">margin leakage</Link>.
      </p>

      <h2>Making the move</h2>
      <p>
        Read <Link href="/best-efforts-to-mandatory">moving from best efforts to mandatory</Link>{" "}
        for a step by step transition, and{" "}
        <Link href="/mortgage-pipeline-hedging">mortgage pipeline hedging 101</Link> for how the
        hedge works.
      </p>
    </GuideArticle>
  );
}
