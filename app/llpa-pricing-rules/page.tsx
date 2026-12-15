import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { PriceStackDiagram, GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/llpa-pricing-rules");

export const metadata: Metadata = pageMetadata({
  title: "Loan level price adjustments (LLPAs) and pricing rules",
  description: guide.description,
  path: guide.path,
  shareTitle: "LLPAs explained: loan level price adjustments and pricing rules | Ratesboard",
});

const MINUS = "−";

/** Illustrative grid: credit score rows by LTV columns, in points. Not any agency's real grid. */
const gridCols = ["60.01 to 70", "70.01 to 75", "75.01 to 80", "80.01 to 85"];
const gridRows = [
  {
    score: "780 and above",
    cells: ["0.000", "0.000", `${MINUS}0.125`, `${MINUS}0.250`],
  },
  {
    score: "760 to 779",
    cells: ["0.000", `${MINUS}0.125`, `${MINUS}0.250`, `${MINUS}0.375`],
  },
  {
    score: "740 to 759",
    cells: [`${MINUS}0.125`, `${MINUS}0.250`, `${MINUS}0.375`, `${MINUS}0.500`],
  },
  {
    score: "720 to 739",
    cells: [`${MINUS}0.250`, `${MINUS}0.500`, `${MINUS}0.625`, `${MINUS}0.750`],
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What is an LLPA?",
    a: "A loan level price adjustment is a change to a loan's base price based on its risk traits, such as credit score, loan to value, occupancy, property type, loan purpose or loan amount. Agencies and investors publish LLPAs as grids that sit beside the rate sheet.",
  },
  {
    q: "Who pays the LLPA?",
    a: "The adjustment lowers the price of the loan, so it is usually passed to the borrower as a higher rate or more points. A lender can choose to absorb some of it, which then counts as a cost against the lender's margin.",
  },
  {
    q: "Do LLPAs add up?",
    a: "Yes. A loan can hit several grids at once, for example credit score by LTV, plus occupancy, plus loan amount, and the adjustments are added together. Some programs cap the total.",
  },
  {
    q: "What is the difference between an LLPA and margin?",
    a: "An LLPA comes from the agency or investor and reflects the loan's risk. Margin comes from the lender's own pricing policy and covers its costs and profit. A good pricing engine shows them as separate lines.",
  },
];

export default function LlpaPricingRulesPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Loan level price adjustments turn one base price into thousands of loan specific prices. Here is how LLPAs work, how they stack with investor adjustments and margin, and how pricing rules handle them."
      faqs={faqs}
    >
      <h2>What an LLPA is</h2>
      <p>
        A <strong>loan level price adjustment</strong> (LLPA) changes a loan&apos;s base price based
        on its risk. Agencies and investors publish LLPAs as grids beside their rate sheets. A{" "}
        <Link href="/mortgage-pricing-engine">mortgage pricing engine</Link> finds the cells each
        loan falls into and applies them to every rate.
      </p>
      <p>Common LLPA drivers include:</p>
      <ul>
        <li>Credit score by loan to value (LTV), the best known grid</li>
        <li>Occupancy: primary residence, second home or investment property</li>
        <li>Property type: condo, manufactured home, two to four units</li>
        <li>Loan purpose: purchase, rate and term refinance, cash out refinance</li>
        <li>Loan amount, state, subordinate financing and other loan features</li>
      </ul>

      <h2>How an LLPA grid works</h2>
      <p>
        The example below shows the shape of a credit score by LTV grid. The numbers are
        illustrative, not any agency&apos;s or investor&apos;s real grid.
      </p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Credit score</th>
              {gridCols.map((c) => (
                <th key={c} scope="col" className="num">
                  LTV {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gridRows.map((r) => (
              <tr key={r.score}>
                <td>{r.score}</td>
                {r.cells.map((c, i) => (
                  <td key={gridCols[i]} className="num">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="guide-caption">Illustrative adjustments in points. Not a real grid.</p>
      <p>
        A loan with a 745 credit score at 82% LTV falls in the 740 to 759 row and the 80.01 to 85
        column, so in this example its price drops by 0.500 points, or 50 bp. The engine then checks
        every other grid the loan touches and adds those adjustments too.
      </p>

      <PriceStackDiagram />

      <h2>How LLPAs stack with everything else</h2>
      <ol>
        <li>
          <strong>Base price</strong> from the rate sheet, by product, rate and lock period.
        </li>
        <li>
          <strong>LLPAs</strong> from the agency or investor grids the loan falls into.
        </li>
        <li>
          <strong>Investor adjustments</strong> such as loan amount, state or specific product
          features.
        </li>
        <li>
          <strong>Lock period</strong> adjustment for longer locks.
        </li>
        <li>
          <strong>Your margin</strong> from your pricing policy, by channel, branch, product or loan
          officer, plus any concessions.
        </li>
      </ol>
      <p>
        Ratesboard shows each of these as its own line, with the grid cell or policy it came from,
        and the lines add up to the final price.
      </p>

      <GuideShot shot="priceALoanTrayPanel">
        <strong>Each LLPA on its own line.</strong> The price breakdown lists every adjustment the
        loan picked up, so nobody has to guess why a price moved. Sample data.
      </GuideShot>

      <h2>Pricing rules beyond the grids</h2>
      <p>
        Agency and investor grids are only part of the story. Lenders add their own pricing rules: a
        better price for a target market, an adjustment for a loan feature, or a margin change for
        one branch. In some engines, rules can only use a fixed list of fields.
      </p>
      <p>Ratesboard lets you:</p>
      <ul>
        <li>Write a pricing rule against any field on the loan, including fields you define</li>
        <li>Add unlimited margin layers by channel, branch, investor, product or loan officer</li>
        <li>Version rules with your releases and see which layers touched any loan</li>
        <li>Test a rule on real scenarios before it goes live</li>
      </ul>

      <h2>Absorbed LLPAs and the lock desk</h2>
      <p>
        When a lender absorbs part of an LLPA to win a loan, that is a real cost. Ratesboard counts
        absorbed LLPAs and concessions against margin on every lock, so the{" "}
        <Link href="/lock-desk">lock desk</Link> sees the true margin before anyone approves.
      </p>

      <div className="guide-callout">
        <p>
          <strong>Every LLPA on its own line.</strong> Ratesboard shows every adjustment behind the
          final price and where it came from. <Link href="/platform">See the product</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
