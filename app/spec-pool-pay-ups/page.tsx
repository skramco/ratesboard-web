import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { PayUpDiagram } from "@/components/GuideFigures";
import { HedgeRoadmap } from "@/components/HedgeRoadmap";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/spec-pool-pay-ups");

export const metadata: Metadata = pageMetadata({
  title: "Spec pool pay-ups",
  description: guide.description,
  path: guide.path,
  shareTitle: "Spec pool pay-ups for mortgage lenders, explained | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What is a spec pool pay-up?",
    a: "A pay-up is the extra price an MBS investor pays, above the generic TBA price, for a specified pool whose loans are expected to prepay more slowly, such as low loan balance pools.",
  },
  {
    q: "Why are slower-prepaying loans worth more?",
    a: "Investors who buy a pool above par lose value when borrowers refinance early. Loans that tend to prepay slowly protect that value, so investors pay more for them.",
  },
  {
    q: "Can a best efforts lender earn pay-ups?",
    a: "Not directly. A best efforts investor may reflect pay-up value in its own price, but the lender only captures pay-ups by pooling and selling the loans itself on mandatory execution.",
  },
];

export default function SpecPoolPayUpsPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Some loans are worth more than the generic TBA price because investors expect them to prepay slowly. Capturing that pay-up, and deciding how much of it to price back to the borrower, is a core capital markets skill."
      faqs={faqs}
    >
      <h2>What a pay-up is</h2>
      <p>
        Most agency loans are sold into generic <strong>TBA</strong> pools. A{" "}
        <strong>specified pool</strong> (spec pool) is built from loans with a shared trait that
        makes them prepay more slowly, and MBS investors pay a premium over TBA for it: the{" "}
        <strong>pay-up</strong>. Pay-ups change with the market and are usually larger on higher
        coupons, where early prepayment costs the investor most.
      </p>

      <PayUpDiagram />

      <h2>Traits that can earn a pay-up</h2>
      <ul>
        <li>
          <strong>Loan balance:</strong> lower balance loans have less to gain from refinancing, so
          low balance tiers are the classic spec pools.
        </li>
        <li>
          <strong>Geography:</strong> loans in states with higher refinance costs or slower
          prepayment history.
        </li>
        <li>
          <strong>High LTV or lower credit score:</strong> borrowers who find it harder to
          refinance.
        </li>
        <li>
          <strong>Investor property and second homes:</strong> loans that historically prepay more
          slowly.
        </li>
      </ul>
      <p>
        Which traits pay, and how much, changes with the market. Your hedge advisor or trading
        partner tracks current pay-ups.
      </p>

      <h2>Pool allocation</h2>
      <p>
        Pay-ups are captured in <strong>pool allocation</strong>: deciding which closed loans go
        into which pools. A loan with a pay-up trait that lands in a generic TBA pool gives the
        pay-up away. Allocation also has to fill TBA commitments and respect limits, such as how
        much <Link href="/mortgage-price-components">high balance</Link> a pool can hold.
      </p>

      <h2>Pricing the pay-up into the loan</h2>
      <p>
        If the pay-up only appears at sale, it is profit the lender could not use to compete.
        Pricing part of it into the loan officer&apos;s rate wins loans with pay-up traits, and
        holding the rest keeps margin. Either way, tracking the pay-up from lock to sale shows
        whether it was actually captured. A pay-up priced in and not captured is{" "}
        <Link href="/margin-leakage">leakage</Link>.
      </p>

      <HedgeRoadmap only={[7, 6, 0]} />
    </GuideArticle>
  );
}
