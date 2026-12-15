import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { PullThroughDiagram, GuideShot } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/pull-through");

export const metadata: Metadata = pageMetadata({
  title: "Pull-through and fallout",
  description: guide.description,
  path: guide.path,
  shareTitle: "Mortgage pull-through and fallout, explained | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What is pull-through in mortgage lending?",
    a: "Pull-through is the share of locked loans that close and fund. It is usually measured as funded volume divided by locked volume, and forecast for the current pipeline by loan stage, purpose and rate movement.",
  },
  {
    q: "What is the difference between hard and soft fallout?",
    a: "Hard fallout is a lock that never funds: the borrower cancels, is denied or goes to another lender. Soft fallout is a loan that funds on worse terms for the lender, usually a renegotiated rate or price.",
  },
  {
    q: "Why does pull-through matter for hedging?",
    a: "The hedge covers loans expected to close, not every lock. If pull-through is overestimated the lender is over-hedged and pays to unwind; if it is underestimated the lender is exposed when rates move.",
  },
];

export default function PullThroughPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Pull-through decides how much of the pipeline gets hedged. Getting it wrong in either direction costs money. Here is how it is measured, what moves it, and how lock policy affects it."
      faqs={faqs}
    >
      <h2>What pull-through is</h2>
      <p>
        <strong>Pull-through</strong> is the share of interest rate lock commitments that close and
        fund. The rest is <strong>fallout</strong>. On a $100 million locked pipeline with 80%
        expected pull-through, the hedge is sized to about $80 million (illustrative). See{" "}
        <Link href="/mortgage-pipeline-hedging">pipeline hedging 101</Link>.
      </p>
      <ul>
        <li>
          <strong>Hard fallout:</strong> the lock never funds, because the borrower cancels, is
          denied or leaves for another lender.
        </li>
        <li>
          <strong>Soft fallout:</strong> the loan funds, but on worse terms for the lender, such as
          a renegotiated rate.
        </li>
      </ul>

      <PullThroughDiagram />

      <h2>What moves pull-through</h2>
      <ul>
        <li>
          <strong>Rate moves:</strong> when rates fall after a lock, borrowers are more likely to
          shop or renegotiate, so pull-through drops just when the hedge is losing money.
        </li>
        <li>
          <strong>Loan stage:</strong> a loan in underwriting or cleared to close is far more likely
          to fund than one locked at application.
        </li>
        <li>
          <strong>Purpose:</strong> purchase loans tend to pull through more reliably than
          refinances.
        </li>
        <li>
          <strong>Channel and source:</strong> retail, wholesale and lead sources behave
          differently, as can branches and loan officers.
        </li>
        <li>
          <strong>Lock policy:</strong> when you allow locks, how long, and how relocks, extensions
          and float downs work.
        </li>
      </ul>

      <h2>How it is measured and forecast</h2>
      <p>
        Hedge providers model pull-through from lock history: every lock, every status change and
        every outcome, grouped by stage, purpose, channel and how far the market moved since the
        lock. The model is only as good as the lock data. Missing status changes and re-keyed locks
        make it worse.
      </p>

      <h2>How lock policy moves fallout</h2>
      <p>
        A <Link href="/lock-policy">lock policy</Link> is a pull-through tool. Requiring milestones
        before a lock, pricing float downs and relocks at their cost, and limiting lock periods all
        raise pull-through and lower hedge cost. Ratesboard can stop locks for review when required
        loan milestones are missing, and sets lock policy by channel.
      </p>

      <GuideShot shot="pipeline">
        <strong>The pipeline, lock by lock.</strong> Saved scenarios, floating loans and locks with
        product, rate, price, lock term and end date. Sample data.
      </GuideShot>

      <h2>The pricing engine&apos;s role</h2>
      <p>
        The pricing engine holds the cleanest record of every lock, its terms and every change.
        Sending that to the hedge provider as it happens, instead of in a nightly file or by hand,
        is the simplest way to improve the pull-through model.
      </p>

      <HedgeRoadmap only={[3, 9, 2]} />
    </GuideArticle>
  );
}
