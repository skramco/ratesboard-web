import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/wholesale-pricing-engine");

export const metadata: Metadata = pageMetadata({
  title: "Wholesale and broker pricing engine",
  description: guide.description,
  path: guide.path,
  shareTitle: "Wholesale mortgage pricing engine for broker channels | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What is a wholesale pricing engine?",
    a: "It is a mortgage pricing engine set up for a wholesale lender's broker channel. Brokers price and lock loans in the lender's broker portal, with broker compensation and wholesale margins applied, while the lender's internal economics stay hidden.",
  },
  {
    q: "Can retail and wholesale share one pricing engine?",
    a: "Yes. In Ratesboard, retail, wholesale and broker paths share the same underlying price stack, each with its own margins, comp and lock policy.",
  },
  {
    q: "Do brokers see the lender's margin?",
    a: "No. In Ratesboard, margin and profitability stay in desk and capital markets roles. They never show in loan officer or broker views.",
  },
];

export default function WholesalePricingEnginePage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Wholesale lenders price for two audiences at once: brokers who need fast, clear prices, and a lock desk that needs to protect margin. Here is what a wholesale pricing engine has to get right."
      faqs={faqs}
    >
      <h2>What a wholesale pricing engine does</h2>
      <p>
        A <strong>wholesale pricing engine</strong> is a{" "}
        <Link href="/mortgage-pricing-engine">mortgage pricing engine</Link> that serves a
        lender&apos;s broker channel. Brokers price scenarios and request locks, usually in a broker
        portal. The engine applies the lender&apos;s rate sheets, adjustments, wholesale margin and
        broker compensation, and returns prices the broker can quote to the borrower.
      </p>

      <h2>What wholesale lenders need</h2>
      <h3>One price stack, separate channels</h3>
      <p>
        Ratesboard configures retail, wholesale and broker paths with their own comp plans and
        overlays while sharing the same underlying price stack. A sheet update or rule change goes
        live for every channel at once.
      </p>
      <h3>Margin where you compete</h3>
      <p>
        Broker channels are price sensitive. Set margin by channel, branch, investor, product or
        loan officer, tighten it where you compete and hold it everywhere else. Each layer is its
        own line in the price breakdown.
      </p>
      <h3>Clear prices for brokers, private economics for you</h3>
      <p>
        Brokers see their price and the adjustments that built it. Margin, concessions and
        profitability stay on the lock desk view.
      </p>
      <h3>Exceptions with limits</h3>
      <p>
        Price exceptions route through an approval chain with bp and dollar limits, and approvers
        can counter instead of granting the full ask. See the{" "}
        <Link href="/lock-desk">lock desk</Link>.
      </p>
      <h3>A wholesale lock policy</h3>
      <p>
        Wholesale gets its own lock policy settings in Ratesboard: lock periods, extensions,
        relocks, float downs and after-hours locks. See <Link href="/lock-policy">lock policy</Link>
        .
      </p>
      <h3>An API for your broker portal</h3>
      <p>
        Pricing and lock operations are available by API, so your broker portal or custom apps use
        the same engine as your own team.
      </p>

      <GuideShot shot="reviewAndLock">
        <strong>Review before you lock.</strong> Rate, final price, loan officer comp and borrower
        payment on one screen, with the price breakdown. Sample data.
      </GuideShot>

      <h2>What to ask a vendor</h2>
      <ul>
        <li>Can retail and wholesale share one engine with separate margins and comp?</li>
        <li>Can you be sure brokers never see your margin?</li>
        <li>How do broker price exceptions get approved, and with what limits?</li>
        <li>Is the broker portal API priced separately?</li>
      </ul>
      <p>
        More in the <Link href="/choosing-a-pricing-engine">buyer&apos;s checklist</Link>.
      </p>

      <div className="guide-callout">
        <p>
          <strong>Sharper broker pricing without giving up margin.</strong> Ratesboard runs retail
          and wholesale on one engine and shows every basis point.{" "}
          <Link href="/contact">Request a demo</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
