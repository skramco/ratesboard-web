import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/ai-mortgage-pricing");

export const metadata: Metadata = pageMetadata({
  title: "AI mortgage pricing",
  description: guide.description,
  path: guide.path,
  shareTitle: "AI mortgage pricing: what it is and what it is not | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "Does AI set the mortgage price?",
    a: "Not in Ratesboard. The AI turns a scenario written in plain words into loan fields. The price itself comes from the same pricing engine, rate sheets, adjustments and margins as a manual quote, and every line of it is shown.",
  },
  {
    q: "What happens when the scenario leaves something out?",
    a: "Ratesboard fills in a reasonable default, such as a primary residence, and flags it as an assumption on the screen. You can change any field and the price updates.",
  },
  {
    q: "Can AI read mortgage rate sheets?",
    a: "Yes. Ratesboard's assistant reads investor and portfolio rate sheets in spreadsheets and PDFs, finds each rate table and adjustment, and asks when something is unclear. Nothing publishes until a person confirms it.",
  },
];

export default function AiMortgagePricingPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="AI is changing how loans get priced, but not by guessing at prices. Here is where AI helps in a mortgage pricing engine, where it should stay out, and how Ratesboard uses it."
      faqs={faqs}
    >
      <h2>The short answer</h2>
      <p>
        <strong>AI mortgage pricing</strong> means using AI to do the slow, manual parts of pricing
        a loan: turning a scenario into loan fields, reading rate sheets, and answering guideline
        questions. The price itself should still come from a deterministic{" "}
        <Link href="/mortgage-pricing-engine">mortgage pricing engine</Link>, with every adjustment
        traceable to a rate sheet or a policy. A price nobody can explain is not one a lender can
        lock.
      </p>

      <h2>Where AI helps</h2>
      <h3>Scenario pricing in plain words</h3>
      <p>
        A loan officer types the scenario the way they would say it, for example &quot;720 FICO,
        $640k purchase in Austin, 10% down, single family, 45-day lock&quot;. Ratesboard fills in
        the loan fields, prices every eligible product and shows each assumption it made, such as a
        primary residence, so the loan officer can change it before trusting the number.
      </p>
      <h3>Reading rate sheets</h3>
      <p>
        Investor and portfolio sheets arrive as spreadsheets and PDFs in different layouts. An
        assistant can find each rate table and adjustment as printed, link them to your products and
        ask when something is unclear. In Ratesboard nothing publishes until a person confirms it.
        See <Link href="/rate-sheet-management">rate sheet management</Link>.
      </p>
      <h3>Answering guideline questions</h3>
      <p>
        Seller guides run to hundreds of pages. Ratesboard lets you search every guideline you sell
        to in plain words and shows the page each answer came from.
      </p>
      <h3>Explaining near misses</h3>
      <p>
        When a loan just misses a program, the useful answer is what would make it fit. Ratesboard
        shows the rule that failed, in plain words, the one change that would make the loan eligible
        and the price after it.
      </p>

      <GuideShot shot="rateLadder">
        <strong>The math stays deterministic.</strong> The rate ladder is priced from the rate
        sheets and rules, the same way every time, with the winning investor on every rate. Sample
        data.
      </GuideShot>

      <h2>Where AI should stay out</h2>
      <ul>
        <li>
          <strong>The math of the price.</strong> Base prices, LLPAs, investor adjustments and
          margin come from published sheets and your policy, applied the same way every time.
        </li>
        <li>
          <strong>Hidden assumptions.</strong> Every field the AI filled in should be visible and
          editable.
        </li>
        <li>
          <strong>Publishing without review.</strong> A rate sheet read by an assistant still needs
          a person to confirm it before loans price against it.
        </li>
      </ul>

      <h2>Questions to ask any vendor about AI</h2>
      <ol>
        <li>Is the price from AI pricing identical to a manual quote on the same fields?</li>
        <li>Does the screen show every assumption the AI made?</li>
        <li>Can you trace every line of the price to a sheet, grid cell or policy?</li>
        <li>Who confirms a rate sheet the AI read before it goes live?</li>
      </ol>
      <p>
        For the full list, use the{" "}
        <Link href="/choosing-a-pricing-engine">pricing engine buyer&apos;s checklist</Link>.
      </p>

      <div className="guide-callout">
        <p>
          <strong>Ratesboard prices any scenario with AI and shows its work.</strong> Same engine,
          same rate sheets as a manual quote, with assumptions flagged and every basis point on the
          screen. <Link href="/platform">See the product</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
