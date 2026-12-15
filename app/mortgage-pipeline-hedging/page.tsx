import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { HedgeFlowDiagram, PullThroughDiagram } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/mortgage-pipeline-hedging");

export const metadata: Metadata = pageMetadata({
  title: "Mortgage pipeline hedging 101",
  description: guide.description,
  path: guide.path,
  shareTitle: "Mortgage pipeline hedging 101 | Ratesboard",
});

/** Illustrative coverage example. */
const coverage = [
  { line: "Locked pipeline (IRLCs)", value: "$100,000,000" },
  { line: "Expected pull-through", value: "80%" },
  { line: "Expected to close", value: "$80,000,000" },
  { line: "TBA forward sales held", value: "$76,000,000" },
  { line: "Coverage", value: "95%" },
];

const faqs: GuideFaq[] = [
  {
    q: "Why do mortgage lenders hedge?",
    a: "Once a lender locks a rate for a borrower, it owns interest rate risk until the loan is sold. If rates rise before the sale, the loan is worth less than the price the lender promised. Hedging offsets that loss.",
  },
  {
    q: "What do lenders use to hedge a pipeline?",
    a: "Most hedge with forward sales of TBA mortgage-backed securities. A TBA short gains value when rates rise, offsetting the loss on the locked loans.",
  },
  {
    q: "Does a lender on best efforts need to hedge?",
    a: "No. On best efforts, the investor takes the interest rate and fallout risk at the moment the loan is locked with them, and builds that cost into the price. Hedging comes with mandatory delivery.",
  },
  {
    q: "Does Ratesboard hedge?",
    a: "No. Ratesboard is an independent pricing engine and works alongside your hedge provider. Your advisor runs the hedge and the trades. Ratesboard owns the price, the lock and the data that feeds the hedge.",
  },
];

export default function MortgagePipelineHedgingPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Every locked loan is a promise the market can break. This guide explains how mortgage lenders hedge that risk, the terms the hedge desk uses, and how the pricing engine and the hedge provider work together."
      faqs={faqs}
    >
      <h2>Why a locked pipeline is risk</h2>
      <p>
        When a lender issues an <strong>interest rate lock commitment</strong> (IRLC), it promises a
        borrower a rate and price for a set number of days. Until the loan is sold, the lender owns
        the change in its value. If rates rise after the lock, the loan is worth less to investors
        than the price the lender promised. Across a pipeline of locks, a small rate move can erase
        a month of margin.
      </p>
      <p>
        On <Link href="/best-efforts-vs-mandatory">best efforts</Link>, the investor takes this risk
        the moment the loan is locked with them. On mandatory delivery, the lender keeps it, and
        hedging is how it manages it.
      </p>

      <PullThroughDiagram />

      <h2>How the hedge works</h2>
      <p>
        Most lenders hedge with forward sales of <strong>TBA</strong> (to-be-announced) mortgage
        backed securities. A TBA trade sets the price today for a pool of loans delivered later,
        matched on agency, coupon, term and settlement month. When rates rise, the locked loans lose
        value and the TBA short gains about the same amount. When rates fall, the reverse happens.
      </p>
      <p>The hedge is sized to the loans expected to close, not to every lock:</p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <tbody>
            {coverage.map((row) => (
              <tr key={row.line}>
                <td>{row.line}</td>
                <td className="num">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="guide-caption">Illustrative numbers.</p>

      <h2>The terms the hedge desk uses</h2>
      <ul>
        <li>
          <strong>Pull-through:</strong> the share of locks expected to fund. It sets how much to
          hedge. See <Link href="/pull-through">pull-through and fallout</Link>.
        </li>
        <li>
          <strong>Coverage or hedge ratio:</strong> hedges held against the pipeline expected to
          close.
        </li>
        <li>
          <strong>Duration and convexity:</strong> how fast the pipeline&apos;s value moves with
          rates, and how that speed changes as rates move. Locks behave differently from TBAs
          because borrowers walk away when rates fall.
        </li>
        <li>
          <strong>Rate shock:</strong> the pipeline and hedge gain or loss for a set move in rates,
          such as 25 or 50 basis points up and down.
        </li>
        <li>
          <strong>Mark to market:</strong> daily revaluation of locks, closed loans and hedges at
          current prices.
        </li>
        <li>
          <strong>Pair-off:</strong> closing out a TBA trade that will not be filled, paying or
          receiving the price difference.
        </li>
        <li>
          <strong>AOT:</strong> assignment of trade, where the lender assigns a TBA position to the
          investor buying the loans instead of pairing it off.
        </li>
      </ul>

      <h2>Who does what</h2>
      <p>
        A capital markets team hedges with a <strong>hedge provider</strong> or advisor, such as an
        independent firm that models pull-through, monitors coverage, executes TBA trades, runs mark
        to market and advises on loan sales. The <strong>pricing engine</strong> is where every lock
        starts. The cleaner the hand-off between them, the less margin leaks.
      </p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Job</th>
              <th scope="col">Hedge provider</th>
              <th scope="col">Pricing engine</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pull-through models, coverage, rate shock</td>
              <td>Owns it</td>
              <td>Supplies every lock and status change</td>
            </tr>
            <tr>
              <td>TBA trades, AOTs, pair-offs</td>
              <td>Owns it</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Mark to market and hedge P&amp;L</td>
              <td>Owns it</td>
              <td>Supplies the locked price and every component</td>
            </tr>
            <tr>
              <td>The price the loan officer quotes</td>
              <td>Supplies market execution</td>
              <td>Owns it</td>
            </tr>
            <tr>
              <td>Lock policy and margin on every lock</td>
              <td>Feels the cost</td>
              <td>Owns it</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        When the two systems do not talk, the head of capital markets moves between screens, re-keys
        locks and finds out about fallout late. That gap is where{" "}
        <Link href="/margin-leakage">margin leakage</Link> lives.
      </p>

      <HedgeRoadmap only={[2, 3, 0, 9]} />

      <HedgeFlowDiagram />

      <h2>Where to go next</h2>
      <p>
        If you sell on best efforts today, read{" "}
        <Link href="/best-efforts-to-mandatory">moving from best efforts to mandatory</Link>. If you
        hedge already, read <Link href="/pricing-to-mandatory">pricing to mandatory execution</Link>
        .
      </p>
    </GuideArticle>
  );
}
