import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { LeakageDiagram, GuideShot } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { formatUsd } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/margin-leakage");

export const metadata: Metadata = pageMetadata({
  title: "Margin leakage in mortgage lending",
  description: guide.description,
  path: guide.path,
  shareTitle: "Margin leakage: where mortgage lenders lose basis points | Ratesboard",
});

const annualVolumes = [500_000_000, 1_000_000_000, 5_000_000_000];
const leakBp = [1, 2, 4];

function volumeLabel(v: number): string {
  return v >= 1_000_000_000 ? `$${v / 1_000_000_000} billion` : `$${v / 1_000_000} million`;
}

const sources = [
  {
    name: "Concessions",
    where:
      "Price exceptions granted without limits, or approved at the full ask when a smaller counter would have won the loan.",
    today: "Approval chains with bp and dollar limits, and counters",
  },
  {
    name: "Absorbed LLPAs",
    where: "Adjustments the lender quietly eats to hit a rate, never counted against margin.",
    today: "Counted against margin on every lock",
  },
  {
    name: "Stale prices",
    where:
      "Locks taken on a sheet the market has already moved past, or after an investor put pricing on hold.",
    today: "Review triggers for market moves and investor holds",
  },
  {
    name: "Relocks, extensions and float downs",
    where: "Lock policy events priced below their real cost to the hedge, or waived by habit.",
    today: "Set by channel in lock policy",
  },
  {
    name: "Best execution misses",
    where:
      "Loans sold to an investor that was not best ex on the day, or priced off a sheet that was not the best available.",
    today: "Every investor priced line by line",
  },
  {
    name: "Pair-offs and fallout",
    where:
      "Hedges sized to locks that never close, and pair-off costs that never make it back into pricing.",
    today: null,
  },
  {
    name: "Unpriced pay-ups",
    where:
      "Spec pool pay-ups, buy-up and buy-down choices, and servicing value the lender earns on sale but never reflects in its price, so it loses deals it could have won.",
    today: null,
  },
  {
    name: "Re-keying between systems",
    where: "Locks typed again into the hedge system, with late or missing status changes.",
    today: null,
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What is margin leakage in mortgage lending?",
    a: "Margin leakage is the gap between the margin a lender plans on each loan and the margin it actually earns after concessions, absorbed adjustments, lock policy events, hedge costs and the loan sale.",
  },
  {
    q: "How much does leakage cost?",
    a: "One basis point is 0.01% of loan amount. On $1 billion of annual volume, each basis point is $100,000 a year, so 1 to 4 bp of leakage costs $100,000 to $400,000.",
  },
  {
    q: "How do you find leakage?",
    a: "Compare target margin with actual margin on every lock, with each concession, absorbed adjustment and policy event as its own line. Then follow the loan to sale and compare the price you assumed with the execution you got.",
  },
];

export default function MarginLeakagePage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Most lenders know their target margin. Few know how much of it they actually keep. A basis point here and two there, between the price, the lock, the hedge and the sale, adds up fast at volume."
      faqs={faqs}
    >
      <h2>What leakage is</h2>
      <p>
        <strong>Margin leakage</strong> is margin a lender plans for and never collects. It rarely
        shows up as one big mistake. It is a concession granted at the full ask, an LLPA absorbed
        without anyone counting it, a relock waived, a pay-up earned on sale but never priced into
        the loan. Each one is small. Together they decide whether a month is profitable.
      </p>

      <h2>What a few basis points are worth</h2>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Annual funded volume</th>
              {leakBp.map((bp) => (
                <th key={bp} scope="col" className="num">
                  {bp} bp leakage
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {annualVolumes.map((v) => (
              <tr key={v}>
                <td>{volumeLabel(v)}</td>
                {leakBp.map((bp) => (
                  <td key={bp} className="num">
                    {formatUsd((v * bp) / 10_000)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="guide-caption">
        Lost margin per year. One basis point is 0.01% of loan amount.
      </p>

      <LeakageDiagram />

      <h2>Where basis points leak</h2>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Source</th>
              <th scope="col">How it leaks</th>
              <th scope="col">Ratesboard today</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((s) => (
              <tr key={s.name}>
                <td>
                  <strong>{s.name}</strong>
                </td>
                <td>{s.where}</td>
                <td>{s.today ?? <span className="soon-pill">Coming soon</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <GuideShot shot="lockDeskDetail">
        <strong>Concessions in plain sight.</strong> On the lock desk, each lock shows its margin
        against the set margin, so a concession is approved on purpose or not at all. Sample data.
      </GuideShot>

      <h2>How to stop it</h2>
      <ol>
        <li>
          <strong>Show margin against target on every lock,</strong> with concessions and absorbed
          LLPAs counted as cost before anyone approves. See the{" "}
          <Link href="/lock-desk">lock desk</Link>.
        </li>
        <li>
          <strong>Put limits on concessions.</strong> Route exceptions through an approval chain
          with bp and dollar limits, and let approvers counter.
        </li>
        <li>
          <strong>Price lock policy events at their real cost.</strong> Relocks, extensions and
          float downs cost the hedge. See <Link href="/lock-policy">lock policy</Link>.
        </li>
        <li>
          <strong>Stop locks on stale prices</strong> when the market moves past the sheet or an
          investor puts pricing on hold.
        </li>
        <li>
          <strong>Price the execution you actually get,</strong> including pay-ups and servicing
          value, so better execution shows up in the loan officer&apos;s price. See{" "}
          <Link href="/mortgage-price-components">components of a mortgage price</Link>.
        </li>
        <li>
          <strong>Connect the pricing engine and the hedge,</strong> so every lock and fallout
          reaches your hedge provider without re-keying.
        </li>
      </ol>

      <HedgeRoadmap only={[3, 2, 7, 4]} />
    </GuideArticle>
  );
}
