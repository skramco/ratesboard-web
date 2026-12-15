import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/best-execution");

export const metadata: Metadata = pageMetadata({
  title: "Mortgage best execution",
  description: guide.description,
  path: guide.path,
  shareTitle: "Mortgage best execution (best ex), explained | Ratesboard",
});

const MINUS = "−";

/** Illustrative best execution for one loan at one rate. */
const sample = [
  { investor: "Investor A", price: "101.125", diff: "0.000", best: true },
  { investor: "Investor B", price: "101.050", diff: `${MINUS}0.075` },
  { investor: "Investor C", price: "100.900", diff: `${MINUS}0.225` },
  { investor: "Portfolio", price: "100.750", diff: `${MINUS}0.375` },
];

const faqs: GuideFaq[] = [
  {
    q: "What does best ex mean in mortgage lending?",
    a: "Best ex, short for best execution, is the investor or program that pays the most for a given loan at a given rate and lock period, after every adjustment. Lenders that sell loans use it to decide where each loan goes.",
  },
  {
    q: "Is best execution only about price?",
    a: "No. Price comes first, but lenders also weigh eligibility, the investor's overlays, turn times, purchase history and how much volume they want to send each investor. A good engine shows the price gap so those trade offs are clear.",
  },
  {
    q: "Can investors see where they lose best execution?",
    a: "Investors on Ratesboard get a daily view of how often their products are priced, how often they are best execution, and by how many basis points they lost the rest, by credit score, LTV and loan amount.",
  },
];

export default function BestExecutionPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Best execution decides which investor buys each loan and how much the lender earns on it. Here is how mortgage best ex works and what a pricing engine needs to get it right."
      faqs={faqs}
    >
      <h2>What best execution means</h2>
      <p>
        <strong>Mortgage best execution</strong>, or best ex, is the investor or program that pays
        the most for a loan at a chosen rate and lock period, after every adjustment. For a lender
        that sells its loans, best ex is where margin is won or lost, one loan at a time.
      </p>

      <h2>A best ex comparison</h2>
      <p>
        The table shows the shape of a best execution comparison for one loan at one rate. The
        numbers are illustrative.
      </p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Investor</th>
              <th scope="col" className="num">
                Price
              </th>
              <th scope="col" className="num">
                Vs. best
              </th>
            </tr>
          </thead>
          <tbody>
            {sample.map((row) => (
              <tr key={row.investor}>
                <td>
                  {row.investor}
                  {row.best ? " (best ex)" : ""}
                </td>
                <td className="num">{row.price}</td>
                <td className="num">{row.diff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="guide-caption">Illustrative prices in points, after all adjustments.</p>
      <p>
        Here Investor A is best ex by 0.075 points, or 7.5 bp, over Investor B. On a $400,000 loan,
        that gap is $300.
      </p>

      <GuideShot shot="rateLadder">
        <strong>Best ex on every rate.</strong> The ladder compares investors at each rate and marks
        the best price. Sample data with made-up investors.
      </GuideShot>

      <h2>What it takes to get best ex right</h2>
      <h3>Every investor priced on its live sheet</h3>
      <p>
        A best ex ranking is only as good as the slowest sheet in it. Each investor&apos;s latest
        sheet has to be in the engine. See{" "}
        <Link href="/rate-sheet-management">rate sheet management</Link>.
      </p>
      <h3>Every adjustment applied correctly</h3>
      <p>
        Two investors can publish the same base price and still differ by tens of basis points after{" "}
        <Link href="/llpa-pricing-rules">LLPAs</Link> and investor adjustments. A line by line
        breakdown shows exactly why one investor wins.
      </p>
      <h3>Eligibility and near misses</h3>
      <p>
        An investor that would be best ex but rejects the loan on an overlay is not best ex.
        Ratesboard shows near misses: the one change that would make a loan eligible with an
        investor, and the price after it.
      </p>
      <h3>The full sell side at the lock</h3>
      <p>
        At the lock, the desk needs more than the investor price: hedge cost, expected pickups,
        absorbed LLPAs and concessions. Ratesboard puts the loan officer&apos;s price and the
        investor sell side on one screen. See the <Link href="/lock-desk">lock desk</Link>.
      </p>

      <h2>Best execution for correspondent lenders</h2>
      <p>
        Correspondent lenders live on best ex. Read about the{" "}
        <Link href="/correspondent-pricing-engine">correspondent pricing engine</Link>, or, if you
        are an investor, how to <Link href="/investors">join Ratesboard at no cost</Link>.
      </p>

      <div className="guide-callout">
        <p>
          <strong>Best execution you can explain.</strong> Ratesboard prices every investor you sell
          to and shows every basis point behind each price.{" "}
          <Link href="/contact">Request a demo</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
