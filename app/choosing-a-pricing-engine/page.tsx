import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/choosing-a-pricing-engine");

export const metadata: Metadata = pageMetadata({
  title: "How to choose a mortgage pricing engine",
  description: guide.description,
  path: guide.path,
  shareTitle: "How to choose a mortgage pricing engine (PPE): buyer's checklist | Ratesboard",
});

type ChecklistGroup = { heading: string; questions: string[] };

const checklist: ChecklistGroup[] = [
  {
    heading: "Pricing accuracy and transparency",
    questions: [
      "Can a loan officer see every adjustment behind the final price, and where each one came from?",
      "Can the lock desk see the investor sell side next to the loan officer's price?",
      "When a loan is ineligible, does the engine say what would make it eligible, and at what price?",
      "Can it price a scenario described in plain words, not only a full form?",
    ],
  },
  {
    heading: "Rate sheets and investors",
    questions: [
      "Who maps a new investor's rate sheet, and how long does it take?",
      "What happens when an investor changes its sheet format?",
      "How fast is a midday reprice live in the engine?",
      "Can you load your own portfolio or non-delegated sheets?",
    ],
  },
  {
    heading: "Rules and margins",
    questions: [
      "Can a pricing rule use any field on the loan, including your custom fields?",
      "Can you set margin by channel, branch, product, investor and loan officer?",
      "Is there a limit on adjustment or margin layers?",
      "Do rule changes go live for every channel at once, with a record of who changed what?",
    ],
  },
  {
    heading: "Lock desk and lock policy",
    questions: [
      "Does every lock show its margin against your target?",
      "Can locks that miss target or follow a market move stop for review automatically?",
      "Do price exceptions route through an approval chain with bp and dollar limits?",
      "Are relocks, extensions, float downs, program changes and after-hours locks set by your policy?",
    ],
  },
  {
    heading: "Channels, integrations and data",
    questions: [
      "Does one engine serve retail, wholesale and correspondent?",
      "Is there an API, and is it priced separately?",
      "Which LOS integrations exist today, and what do they cost?",
      "Can you export your data, rules and pricing history if you leave?",
    ],
  },
  {
    heading: "Cost and contract",
    questions: [
      "Is the price published, or quoted after a sales call?",
      "What triggers a fee: a user, a pricing request, a lock or a funded loan?",
      "Are relocks and extensions billed again?",
      "What are the setup fees, minimums, term and early termination fees?",
    ],
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What is the most important feature in a mortgage pricing engine?",
    a: "Accurate, explainable prices. If loan officers and the lock desk cannot see how a price was built, every pricing error turns into a support ticket, a lost deal or lost margin.",
  },
  {
    q: "How long should a pricing engine evaluation take?",
    a: "Plan for a few weeks: a week to agree on requirements and scenarios, then side by side pricing on your own loans, then reference calls and contract review.",
  },
  {
    q: "Should the pricing engine include the lock desk?",
    a: "It helps. When pricing and the lock desk share one engine, the price that was quoted is the price that is reviewed and locked, and margin is visible on every lock.",
  },
];

export default function ChoosingAPricingEnginePage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Choosing a mortgage pricing engine is a multi-year decision that touches every loan. Use this checklist to compare vendors on what matters, then test them on your own loans."
      faqs={faqs}
    >
      <h2>Start with the problem you are solving</h2>
      <p>
        Lenders change their <strong>product and pricing engine</strong> (PPE) for a handful of
        reasons: prices that loan officers cannot explain, slow rate sheet updates, margin leaking
        through concessions, a lock desk run on email, or a cost that grows faster than volume.
        Write down your top three before you talk to any vendor, and weight the checklist below
        toward them.
      </p>
      <p>
        New to the category? Start with{" "}
        <Link href="/mortgage-pricing-engine">what a mortgage pricing engine is</Link>.
      </p>

      <h2>The buyer&apos;s checklist</h2>
      <p>Ask every vendor the same questions, and ask them to show the answer in the product.</p>
      {checklist.map((group) => (
        <section key={group.heading}>
          <h3>{group.heading}</h3>
          <ul className="check-list check-list--light">
            {group.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>
      ))}

      <GuideShot shot="priceALoanTrayPanel">
        <strong>Ask every vendor to show its work.</strong> In Ratesboard every price opens to its
        breakdown: base price, each adjustment, the margin and the rate sheet it came from. Sample
        data.
      </GuideShot>

      <h2>Run a side by side pricing test</h2>
      <p>A demo shows the best case. A pricing test on your own loans shows the real one.</p>
      <ol>
        <li>
          <strong>Pick 20 to 30 recent loans</strong> across your main products and channels,
          including a few edge cases: high LTV, jumbo, non-owner occupied, a state with its own
          adjustments.
        </li>
        <li>
          <strong>Price them on the same sheet</strong> in each engine and in your current process,
          at the same time of day.
        </li>
        <li>
          <strong>Compare line by line,</strong> not only the final price. Any gap should trace to a
          specific adjustment.
        </li>
        <li>
          <strong>Test the lock path:</strong> a clean lock, a price exception, an extension and a
          relock, with your own lock policy.
        </li>
        <li>
          <strong>Time a sheet change.</strong> Ask how long a midday reprice takes to go live.
        </li>
      </ol>

      <h2>Compare the total cost</h2>
      <p>
        Put every vendor&apos;s quote on the same basis: total monthly cost at a normal and a busy
        month, with every module you need, setup and integration fees spread over the term. The{" "}
        <Link href="/pricing-engine-cost">pricing engine cost guide</Link> walks through the models
        and the costs that sit outside the license.
      </p>

      <h2>Red flags</h2>
      <ul>
        <li>The vendor cannot show how a specific price was built.</li>
        <li>New investors or sheet changes depend on the vendor&apos;s queue.</li>
        <li>Margin is visible to loan officers or brokers, or not visible to the desk.</li>
        <li>Price is only available after a proposal, with long minimum terms.</li>
        <li>No clear way to export your rules and history if you leave.</li>
      </ul>

      <div className="guide-callout">
        <p>
          <strong>Put Ratesboard through this checklist.</strong> It shows every basis point behind
          the final price, prices scenarios with AI, includes the{" "}
          <Link href="/lock-desk">lock desk</Link> and <Link href="/lock-policy">lock policy</Link>,
          and publishes its <Link href="/pricing">price</Link>. Bring your own loans to the demo.
        </p>
      </div>
    </GuideArticle>
  );
}
