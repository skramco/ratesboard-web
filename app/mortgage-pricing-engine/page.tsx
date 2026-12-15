import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/mortgage-pricing-engine");

export const metadata: Metadata = pageMetadata({
  title: "What is a mortgage pricing engine (PPE)?",
  description: guide.description,
  path: guide.path,
  shareTitle: "What is a mortgage pricing engine (PPE)? | Ratesboard",
});

const MINUS = "−";

/** Illustrative only. Price in points; adjustments in points and basis points. */
const sample = [
  {
    line: "Base price, 30-year fixed at 6.250%",
    source: "Investor rate sheet",
    pts: "101.250",
    bp: "",
  },
  {
    line: "Credit score 740 to 759, LTV 80 to 85",
    source: "LLPA grid",
    pts: `${MINUS}0.375`,
    bp: `${MINUS}37.5`,
  },
  {
    line: "Loan amount $400k to $500k",
    source: "Investor adjustment",
    pts: "+0.125",
    bp: "+12.5",
  },
  {
    line: "45-day lock",
    source: "Lock period adjustment",
    pts: `${MINUS}0.125`,
    bp: `${MINUS}12.5`,
  },
  {
    line: "Retail margin",
    source: "Lender pricing policy",
    pts: `${MINUS}0.750`,
    bp: `${MINUS}75.0`,
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What does PPE stand for in mortgage lending?",
    a: "PPE stands for product and pricing engine. It is the software that finds which loan products a borrower qualifies for and calculates the rate and price for each one from the lender's rate sheets, adjustments and margins.",
  },
  {
    q: "Is a pricing engine the same as a loan origination system (LOS)?",
    a: "No. The LOS holds the loan file and runs it from application to closing. The pricing engine answers one question for that file: which products fit and at what rate and price. Most lenders connect the two so the loan data flows into the engine and the locked price flows back.",
  },
  {
    q: "Who uses a mortgage pricing engine?",
    a: "Loan officers and brokers use it to quote and request locks. Lock desk analysts use it to review and confirm locks. Secondary and capital markets teams use it to load rate sheets, set margins and watch profitability.",
  },
  {
    q: "What is an LLPA?",
    a: "A loan level price adjustment is a change to the base price based on the loan's risk traits, such as credit score, loan to value, occupancy, property type or loan purpose. Agencies and investors publish them as grids, and the pricing engine applies the right cells to each loan.",
  },
  {
    q: "How much does a pricing engine cost?",
    a: "Vendors charge in different ways, such as per user, per loan or by volume, and many only quote after a sales call. Ratesboard publishes its price: 0.5 bp of locked volume, capped at $50,000 a month. See the cost guide for worked examples.",
  },
];

export default function MortgagePricingEnginePage() {
  return (
    <GuideArticle
      guide={guide}
      lead="A mortgage pricing engine, also called a product and pricing engine or PPE, turns a lender's rate sheets, adjustments and margins into the rate and price a borrower is offered. Here is how it works and what separates one engine from another."
      faqs={faqs}
    >
      <h2>The short answer</h2>
      <p>
        A <strong>mortgage pricing engine</strong> is the software a lender uses to answer two
        questions for any loan scenario: which products can this borrower get, and at what rate and
        price? The industry often calls it a <strong>product and pricing engine</strong>, or{" "}
        <strong>PPE</strong>, because it handles both product eligibility and pricing.
      </p>
      <p>
        Without one, a lender prices loans from investor rate sheets in spreadsheets and PDFs. A PPE
        reads those sheets, applies every adjustment that fits the loan, adds the lender&apos;s own
        margin, and returns a list of rates and prices in seconds. It also usually handles the lock:
        the moment the lender commits to a price for a set number of days.
      </p>

      <h2>What a PPE does, step by step</h2>
      <ol>
        <li>
          <strong>Loads rate sheets.</strong> Investors and agencies publish new rate sheets every
          business day, often several times a day when the market moves. The engine takes in each
          sheet and knows which one is live.
        </li>
        <li>
          <strong>Checks eligibility.</strong> It tests the loan against each product&apos;s
          guidelines: credit score, loan to value, loan amount, property type, occupancy, state and
          more. Products the loan does not fit drop out.
        </li>
        <li>
          <strong>Applies adjustments.</strong> For each eligible product it finds the base price
          for each rate and applies loan level price adjustments (LLPAs), investor adjustments and
          lock period adjustments.
        </li>
        <li>
          <strong>Adds the lender&apos;s margin.</strong> The lender&apos;s own pricing policy sets
          margin by channel, branch, product or loan officer, plus compensation for brokers in
          wholesale.
        </li>
        <li>
          <strong>Returns a rate stack.</strong> The result is a list of rates, each with its final
          price, so the loan officer can pick the rate and cost that suit the borrower.
        </li>
        <li>
          <strong>Locks the loan.</strong> When the borrower is ready, the loan officer requests a
          lock. The lock desk reviews it against the lender&apos;s lock policy and confirms it.
        </li>
      </ol>

      <GuideShot shot="priceALoanTray">
        <strong>A real price in Ratesboard.</strong> The rate ladder for one loan, with the Review
        pricing tray open on the chosen rate: the rate sheet it came from and every adjustment from
        base price to final price. Sample data.
      </GuideShot>

      <h2>How a price is built: an example</h2>
      <p>
        Every final price is a base price plus a stack of adjustments. The example below is
        illustrative, not a real quote, but it shows the shape of what a PPE calculates for each
        rate.
      </p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Line</th>
              <th scope="col">Source</th>
              <th scope="col" className="num">
                Points
              </th>
              <th scope="col" className="num">
                bp
              </th>
            </tr>
          </thead>
          <tbody>
            {sample.map((row) => (
              <tr key={row.line}>
                <td>{row.line}</td>
                <td>{row.source}</td>
                <td className="num">{row.pts}</td>
                <td className="num">{row.bp}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2}>Final price to the borrower</td>
              <td className="num">100.125</td>
              <td className="num" />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="guide-caption">
        Illustrative numbers. A price above 100 is a credit to the borrower; below 100 is a cost.
        One basis point (bp) is 0.01 points.
      </p>
      <p>
        Many engines show only the final price and a short list of adjustments. Ratesboard shows
        every line, with the sheet, grid cell or policy it came from, so loan officers can explain a
        price and the lock desk can check one.
      </p>

      <h2>Who uses a pricing engine</h2>
      <ul>
        <li>
          <strong>Loan officers and brokers</strong> quote scenarios, compare products and request
          locks.
        </li>
        <li>
          <strong>Lock desk analysts</strong> work the queue of lock requests, price exceptions,
          extensions and relocks. See <Link href="/lock-desk">Ratesboard for the lock desk</Link>.
        </li>
        <li>
          <strong>Secondary and capital markets</strong> load rate sheets, set target margins and
          watch profitability across every lock.
        </li>
        <li>
          <strong>Investors</strong> in correspondent lending publish the sheets and guidelines that
          sellers price against. See <Link href="/investors">Ratesboard for investors</Link>.
        </li>
      </ul>

      <h2>Pricing engine vs. LOS vs. spreadsheets</h2>
      <p>
        A <strong>loan origination system</strong> (LOS) runs the loan file from application to
        closing. It is not built to price across many investors and products. A{" "}
        <strong>spreadsheet</strong> can price one product from one sheet, but it breaks down with
        multiple investors, daily sheets, dozens of adjustment grids and more than one channel. The
        PPE sits between them: the LOS sends it the loan data, and the engine sends back eligible
        products, prices and the locked terms.
      </p>

      <h2>What separates one engine from another</h2>
      <h3>How rate sheets get in</h3>
      <p>
        Someone has to map each investor&apos;s sheet into the engine, and every format change can
        break that map. Ask who does it and how long a new investor takes. Ratesboard reads sheets
        with an assistant and you confirm the mapping step by step.
      </p>
      <h3>Whether you can see how a price was built</h3>
      <p>
        A price you cannot explain is a price you cannot defend to a borrower, a loan officer or an
        auditor. Look for a full breakdown of every adjustment and where it came from.
      </p>
      <h3>What happens when a loan is ineligible</h3>
      <p>
        Most engines hide ineligible products or show a reason code. Ratesboard shows the near miss:
        the one change that would make the loan eligible, and the price after it.
      </p>
      <h3>How flexible the pricing rules are</h3>
      <p>
        Some engines only let you adjust price on a fixed list of fields. Ratesboard lets a rule use
        any field on the loan, including your own custom fields, with unlimited margin layers.
      </p>
      <h3>Lock desk and lock policy</h3>
      <p>
        Pricing is only half the job. The lock desk needs margin against target on every lock,
        review triggers and approval chains for concessions. Read about{" "}
        <Link href="/lock-policy">lock policy in Ratesboard</Link>.
      </p>
      <h3>How the engine is priced</h3>
      <p>
        Cost models vary widely. Read{" "}
        <Link href="/pricing-engine-cost">how much a mortgage pricing engine costs</Link> before you
        start talking to vendors, and use the{" "}
        <Link href="/choosing-a-pricing-engine">buyer&apos;s checklist</Link> to compare them.
      </p>

      <div className="guide-callout">
        <p>
          <strong>Ratesboard is a mortgage pricing engine that shows its work.</strong> It prices
          any scenario with AI, lists every basis point behind the final price, and includes the
          lock desk and lock policy. Its price is public: from 0.5 bp of locked volume.{" "}
          <Link href="/platform">See the product</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
