import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import {
  ADDON_BP,
  BASE_BP,
  MONTHLY_PRICE_CAP,
  estimateMonthlyCost,
  formatBasisPoints,
  formatUsd,
} from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/pricing-engine-cost");

export const metadata: Metadata = pageMetadata({
  title: "How much does a mortgage pricing engine cost?",
  description: guide.description,
  path: guide.path,
  shareTitle: "How much does a mortgage pricing engine (PPE) cost? | Ratesboard",
});

const FULL_BP = BASE_BP + ADDON_BP * 2;

/** Monthly locked volume examples, in dollars. */
const volumes = [50_000_000, 100_000_000, 250_000_000, 500_000_000, 1_000_000_000];

function volumeLabel(v: number): string {
  return v >= 1_000_000_000 ? `$${v / 1_000_000_000} billion` : `$${v / 1_000_000} million`;
}

const faqs: GuideFaq[] = [
  {
    q: "How much does a mortgage PPE cost?",
    a: `It depends on the vendor and its pricing model. Many vendors quote only after a sales call. Ratesboard publishes its price: ${formatBasisPoints(BASE_BP)} of locked volume, so $100 million locked in a month costs ${formatUsd(estimateMonthlyCost(100_000_000, false, false))}, capped at ${formatUsd(MONTHLY_PRICE_CAP)} a month.`,
  },
  {
    q: "Why does Ratesboard charge on locked volume instead of per user?",
    a: "Locking a loan is where Ratesboard's cost starts: it stores the full history of prices, LLPAs and eligibility behind every lock so post-lock changes stay accurate. So users, scenario pricing in the app and test or staging environments are not billed extra, and your bill rises and falls with your locked volume.",
  },
  {
    q: "Is a pricing engine priced per user or per loan?",
    a: "Both models exist, along with volume based pricing and flat platform fees. Per user pricing makes you pay for seats whether they lock loans or not. Volume based pricing ties the cost to the loans you actually lock.",
  },
  {
    q: "Does Ratesboard charge for relocks or extensions?",
    a: "No. A loan is billed once, on the initial lock. Relocks, extensions and modifications are not billed again.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Starter is free for 30 days with 1 investor and 5 products.",
  },
];

export default function PricingEngineCostPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Most mortgage pricing engine vendors do not publish their prices. This guide explains the common pricing models, the costs that sit outside the license, and what Ratesboard costs at different volumes."
      faqs={faqs}
    >
      <h2>The short answer</h2>
      <p>
        The cost of a <strong>mortgage pricing engine</strong> (PPE) depends on how the vendor
        charges and how much you lock. Many vendors only share a price after a discovery call and a
        proposal. Ratesboard publishes its price:{" "}
        <strong>{formatBasisPoints(BASE_BP)} of locked volume</strong>, capped at{" "}
        {formatUsd(MONTHLY_PRICE_CAP)} a month, with investors, products, users and environments
        unlimited.
      </p>

      <h2>How pricing engine vendors charge</h2>
      <h3>Per user or per seat</h3>
      <p>
        You pay a monthly fee for each person with a login. It is easy to budget, but you pay for
        every loan officer and analyst whether or not they lock loans, and adding a branch adds cost
        before it adds revenue.
      </p>
      <h3>Per loan or per transaction</h3>
      <p>
        You pay a fee for each loan priced, locked or funded. Check exactly which event triggers the
        fee. A fee on every pricing request or relock costs far more than one on the initial lock.
      </p>
      <h3>Volume based</h3>
      <p>
        You pay a share of the volume you lock, in basis points. Cost rises and falls with your
        business, so a slow month costs less. This is how Ratesboard charges, and the next section
        explains why.
      </p>
      <h3>Platform fee plus add-ons</h3>
      <p>
        A base fee covers the engine, and modules such as the lock desk, API access, LOS
        integration, extra investors or extra environments are priced on top. Total the modules you
        actually need before you compare.
      </p>

      <h2>Costs that sit outside the license</h2>
      <ul>
        <li>
          <strong>Implementation and onboarding.</strong> Setup fees, rate sheet mapping and rules
          setup, and how long it takes before you price live loans.
        </li>
        <li>
          <strong>Adding investors.</strong> Whether each new investor sheet is mapped by the vendor
          for a fee or by your team.
        </li>
        <li>
          <strong>Integrations.</strong> LOS connections and API access are often priced separately.
        </li>
        <li>
          <strong>Minimums and contract terms.</strong> Monthly minimums, multi-year terms and early
          termination fees change the real cost, especially for a growing lender.
        </li>
        <li>
          <strong>Your own team&apos;s time.</strong> Hours spent maintaining sheets and rules, and
          margin lost to pricing errors or stale prices, are real costs even if they are not on the
          invoice.
        </li>
      </ul>

      <h2>Why Ratesboard charges on locked volume</h2>
      <p>
        The lock is where our real cost starts. To lock a loan and run every post-lock step, such as
        relocks, extensions, float downs and program changes, Ratesboard stores the full history
        behind that lock: every price, every LLPA and every eligibility result. Keeping that history
        accurate is our job, so you can focus on closing the loan.
      </p>
      <p>That is why we price on locked volume instead of users:</p>
      <ul>
        <li>
          <strong>No charge per user.</strong> Add every loan officer, analyst and manager you need.
        </li>
        <li>
          <strong>No charge for scenarios.</strong> Pricing hypothetical scenarios in Ratesboard is
          never billed. Only direct API access is an add-on.
        </li>
        <li>
          <strong>No charge for extra environments.</strong> Testing and staging environments are
          included.
        </li>
        <li>
          <strong>No surprises.</strong> The price is published, and each loan is billed once, on
          the initial lock.
        </li>
      </ul>
      <p>
        Your success in capturing the lock is our success. When volumes are up, we both win. When
        volumes are down, your bill goes down too.
      </p>

      <GuideShot shot="lockConfirmation">
        <strong>Billing starts here.</strong> Ratesboard charges on locked volume, so the cost
        begins at the lock confirmation, when the work of storing the full price history starts.
        Sample data.
      </GuideShot>

      <h2>What Ratesboard costs</h2>
      <p>
        Ratesboard charges {formatBasisPoints(BASE_BP)} of locked volume for the platform. API
        access and LOS Integrations each add {formatBasisPoints(ADDON_BP)}, so the rate with both is{" "}
        {formatBasisPoints(FULL_BP)}. The monthly bill is capped at {formatUsd(MONTHLY_PRICE_CAP)},
        and each loan is billed once, on the initial lock.
      </p>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Locked volume per month</th>
              <th scope="col" className="num">
                Platform ({formatBasisPoints(BASE_BP)})
              </th>
              <th scope="col" className="num">
                With both add-ons ({formatBasisPoints(FULL_BP)})
              </th>
            </tr>
          </thead>
          <tbody>
            {volumes.map((v) => (
              <tr key={v}>
                <td>{volumeLabel(v)}</td>
                <td className="num">{formatUsd(estimateMonthlyCost(v, false, false))}</td>
                <td className="num">{formatUsd(estimateMonthlyCost(v, true, true))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="guide-caption">
        Monthly cost from the published rates. Totals stop at the {formatUsd(MONTHLY_PRICE_CAP)}{" "}
        monthly cap.
      </p>
      <p>
        Investors, products, users and environments are unlimited on the platform plan. Starter is
        free for 30 days with 1 investor and 5 products. Try your own numbers with the{" "}
        <Link href="/pricing">pricing calculator</Link>.
      </p>

      <h2>How to compare quotes</h2>
      <ol>
        <li>Pick a typical month of locked volume and loan count, and a busy one.</li>
        <li>Ask each vendor for the total monthly cost at both, with every module you need.</li>
        <li>Add setup fees, integration fees and any minimums, spread over the contract term.</li>
        <li>Divide by locked volume to get an effective cost in basis points, and compare that.</li>
      </ol>
      <p>
        Cost is one line on the checklist. For the rest, read{" "}
        <Link href="/choosing-a-pricing-engine">how to choose a mortgage pricing engine</Link>, or
        start with <Link href="/mortgage-pricing-engine">what a mortgage pricing engine is</Link>.
      </p>
    </GuideArticle>
  );
}
