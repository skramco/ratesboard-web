import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { BuyUpDownDiagram } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/buy-up-buy-down");

export const metadata: Metadata = pageMetadata({
  title: "Buy-up and buy-down grids",
  description: guide.description,
  path: guide.path,
  shareTitle: "Guarantee fee buy-up and buy-down grids, explained | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What is a guarantee fee buy-down?",
    a: "The lender pays the agency an upfront amount to lower the ongoing guarantee fee on a loan. The lower fee leaves more of the note rate for the MBS coupon or for servicing.",
  },
  {
    q: "What is a guarantee fee buy-up?",
    a: "The lender agrees to a higher ongoing guarantee fee and receives an upfront amount in return. It is one way to use note rate above what the coupon and servicing need.",
  },
  {
    q: "Where do the multiples come from?",
    a: "The agencies publish buy-up and buy-down grids that convert each basis point of ongoing fee into upfront price. The multiples change with the market and by product, and lenders get them through their agency relationships.",
  },
];

export default function BuyUpBuyDownPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Note rates come in eighths. MBS coupons come in half points. Buy-up and buy-down grids are how lenders handle the difference, and choosing well on every loan is worth real basis points."
      faqs={faqs}
    >
      <h2>The problem they solve</h2>
      <p>
        When an agency loan goes into an MBS pool, its note rate is split into three parts: the
        coupon paid to MBS investors, the servicing fee, and the agency&apos;s{" "}
        <strong>guarantee fee</strong>. Note rates are set in small steps, but TBA coupons come in
        half-point steps. Whatever is left between the note rate and the nearest coupon, after base
        servicing and guarantee fee, has to go somewhere.
      </p>

      <h2>The three choices</h2>
      <ul>
        <li>
          <strong>Retain it as excess servicing.</strong> Keep the extra strip as part of the
          servicing asset.
        </li>
        <li>
          <strong>Buy up the guarantee fee.</strong> Pay a higher ongoing guarantee fee and receive
          upfront cash from the agency, using the grid&apos;s multiple.
        </li>
        <li>
          <strong>Buy down the guarantee fee.</strong> Pay the agency upfront to lower the ongoing
          fee, so the loan can go into a higher coupon or keep more servicing.
        </li>
      </ul>
      <p>
        Each choice, at each coupon, gives a different total price for the same loan. The best one
        depends on the grid multiples, TBA prices for the coupons on either side, servicing values
        and any <Link href="/spec-pool-pay-ups">spec pay-up</Link>.
      </p>

      <BuyUpDownDiagram />

      <h2>Why it is a leakage point</h2>
      <p>
        A lender that applies one default choice to every loan, or works it out only at pooling
        time, leaves basis points behind on the loans where another choice paid more. And if the
        best choice is not reflected in the loan officer&apos;s price, it cannot help win the loan.
        See <Link href="/margin-leakage">margin leakage</Link>.
      </p>

      <h2>In the price</h2>
      <p>
        Pricing to mandatory execution means running the comparison at quote time and showing the
        chosen buy-up or buy-down as its own line in the price breakdown, next to guarantee fee and
        servicing value. See{" "}
        <Link href="/pricing-to-mandatory">pricing to mandatory execution</Link> and{" "}
        <Link href="/mortgage-price-components">components of a mortgage price</Link>.
      </p>

      <HedgeRoadmap only={[4, 8, 0]} />
    </GuideArticle>
  );
}
