import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { PriceStackDiagram, GuideShot } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/mortgage-price-components");

export const metadata: Metadata = pageMetadata({
  title: "Components of a mortgage price",
  description: guide.description,
  path: guide.path,
  shareTitle: "Components of a mortgage price, beyond the rate sheet | Ratesboard",
});

const components = [
  {
    name: "Base price",
    what: "TBA or investor price for the coupon, product and lock period",
    link: { href: "/rate-sheet-management", label: "Rate sheets" },
  },
  {
    name: "Guarantee fee",
    what: "Agency fee for guaranteeing the MBS, paid as an ongoing strip",
    link: { href: "/buy-up-buy-down", label: "Buy-up and buy-down" },
  },
  {
    name: "Buy-up or buy-down",
    what: "Trades guarantee fee against upfront price to fit the note rate into a coupon",
    link: { href: "/buy-up-buy-down", label: "Buy-up and buy-down" },
  },
  {
    name: "Servicing value",
    what: "Servicing release premium (SRP) if sold released, or the value of retained servicing",
    link: null,
  },
  {
    name: "LLPAs",
    what: "Agency and investor adjustments for credit score, LTV, occupancy, purpose and more",
    link: { href: "/llpa-pricing-rules", label: "LLPAs" },
  },
  {
    name: "High balance",
    what: "Loans above the standard conforming limit, priced and pooled separately",
    link: null,
  },
  {
    name: "Spec pay-up",
    what: "Extra price for loan traits that make a pool prepay slower",
    link: { href: "/spec-pool-pay-ups", label: "Spec pay-ups" },
  },
  {
    name: "Hedge cost",
    what: "Expected cost of hedging the lock period, including fallout",
    link: { href: "/mortgage-pipeline-hedging", label: "Hedging 101" },
  },
  {
    name: "Margin and comp",
    what: "Your margin by channel, branch, product or loan officer, plus broker or LO comp",
    link: null,
  },
  {
    name: "Concessions",
    what: "Approved price exceptions, counted against margin",
    link: { href: "/lock-desk", label: "Lock desk" },
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What goes into a mortgage price?",
    a: "A base price for the coupon and lock period, plus guarantee fee and any buy-up or buy-down, servicing value, loan level price adjustments, high balance and spec pool effects, hedge cost, the lender's margin and comp, and any concessions.",
  },
  {
    q: "Why do these components matter for leakage?",
    a: "Each component is a place where the price the lender quoted and the execution it got can drift apart. Showing every component on its own line makes the drift visible.",
  },
];

export default function MortgagePriceComponentsPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="A best efforts rate sheet hides most of what goes into a mortgage price. On mandatory execution, every component is the lender's to manage, and every one is a place basis points can leak."
      faqs={faqs}
    >
      <h2>Beyond the rate sheet</h2>
      <p>
        A best efforts investor folds guarantee fee, servicing value, pool execution and hedge cost
        into one price. A lender selling <Link href="/best-efforts-vs-mandatory">mandatory</Link>{" "}
        unbundles them and manages each one. A sophisticated pricing engine should show every
        component as its own line, so capital markets can see what each loan is really worth and
        where margin goes.
      </p>

      <PriceStackDiagram />

      <h2>The components</h2>
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">What it is</th>
              <th scope="col">Read more</th>
            </tr>
          </thead>
          <tbody>
            {components.map((c) => (
              <tr key={c.name}>
                <td>
                  <strong>{c.name}</strong>
                </td>
                <td>{c.what}</td>
                <td>{c.link ? <Link href={c.link.href}>{c.link.label}</Link> : null}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>High balance and exposure</h2>
      <p>
        High balance loans sit above the standard conforming limit but within the limit for high
        cost areas. Agencies cap how much high balance can go into a standard TBA pool, so these
        loans are often priced and pooled separately, and capital markets watches exposure to them
        across the pipeline. Pricing that ignores the cap leaks when the loans are sold.
      </p>

      <h2>Pool allocation</h2>
      <p>
        On mandatory, the lender decides which loans go into which pools and commitments. Good
        allocation fills commitments, captures <Link href="/spec-pool-pay-ups">spec pay-ups</Link>{" "}
        and avoids pair-offs. It works best when the pricing engine already knows, at lock, which
        execution the loan is headed for.
      </p>

      <GuideShot shot="priceALoanTrayPanel">
        <strong>The price breakdown today.</strong> Base price, each adjustment and margin, with the
        rate sheet named. Capital markets lines such as buy-up or pay-up are coming soon. Sample
        data.
      </GuideShot>

      <h2>What Ratesboard shows today</h2>
      <p>
        Ratesboard&apos;s price breakdown already shows the base price, every LLPA and investor
        adjustment, lock period, your margin layers, comp and concessions as their own lines, each
        with its source. The lock desk sell side shows investor base price, hedge cost and expected
        pickups.
      </p>

      <HedgeRoadmap only={[4, 5, 6, 7, 8]} />
    </GuideArticle>
  );
}
