import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { RateSheetFlowDiagram, GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/correspondent-pricing-engine");

export const metadata: Metadata = pageMetadata({
  title: "Correspondent pricing engine",
  description: guide.description,
  path: guide.path,
  shareTitle: "Correspondent mortgage pricing engine | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What is correspondent lending?",
    a: "In correspondent lending, a lender closes the loan in its own name and then sells it to an investor, such as a larger bank or aggregator. The lender prices each loan against the investors it sells to and picks the best execution.",
  },
  {
    q: "What is the difference between delegated and non-delegated correspondent?",
    a: "A delegated correspondent underwrites the loan itself under the investor's guidelines. A non-delegated correspondent sends the loan to the investor to underwrite before purchase. Both need to price against each investor's sheet and guidelines.",
  },
  {
    q: "Does it cost investors anything to be in Ratesboard?",
    a: "No. Correspondent investors join Ratesboard at no cost. See the investors page for how it works.",
  },
];

export default function CorrespondentPricingEnginePage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Correspondent lenders price every loan against several investors at once, each with its own rate sheet, adjustments and guidelines. Here is what a correspondent pricing engine needs to do."
      faqs={faqs}
    >
      <h2>What a correspondent pricing engine does</h2>
      <p>
        A <strong>correspondent pricing engine</strong> is a{" "}
        <Link href="/mortgage-pricing-engine">mortgage pricing engine</Link> built for lenders that
        close loans and sell them to investors. For each loan it checks eligibility with every
        investor, prices it on each investor&apos;s sheet, adds the lender&apos;s margin and ranks
        the results, so the lender can lock at the best execution and know who it is selling to.
      </p>

      <RateSheetFlowDiagram />

      <h2>What correspondent lenders need</h2>
      <h3>Every investor&apos;s sheet, live</h3>
      <p>
        Correspondent lenders often sell to many investors, each publishing daily sheets in its own
        format. The engine has to take them all in quickly and correctly. See{" "}
        <Link href="/rate-sheet-management">rate sheet management</Link>.
      </p>
      <h3>Best execution you can trust</h3>
      <p>
        Ranking investors is only useful if every price is right. Ratesboard shows each
        investor&apos;s price line by line, so a gap between two investors traces to a specific
        adjustment. Read about <Link href="/best-execution">mortgage best execution</Link>.
      </p>
      <h3>Guidelines next to the price</h3>
      <p>
        Investor overlays decide which loans fit. Ratesboard reads seller guides and answers
        guideline questions in plain words with the page cited, and shows near misses: the one
        change that would make a loan eligible with an investor, and the price after it.
      </p>
      <h3>Both sides of the trade</h3>
      <p>
        The lock desk sees the loan officer&apos;s price and the investor sell side on one screen:
        investor base price, hedge cost, expected pickups, LLPAs absorbed and concessions. Margin
        stays with the desk and capital markets.
      </p>
      <h3>Lock policy by channel</h3>
      <p>
        Retail, wholesale and non-delegated correspondent each get their own lock policy settings in
        Ratesboard. See <Link href="/lock-policy">lock policy</Link>.
      </p>

      <GuideShot shot="rateLadder">
        <strong>Best price across investors.</strong> Every rate on the ladder shows which investor
        won it. Sample data with made-up investors.
      </GuideShot>

      <h2>For correspondent investors</h2>
      <p>
        Investors can join Ratesboard at no cost. Their rate sheet, seller guide and lock policy go
        into the engine, so sellers price and qualify their loans exactly as published. Learn more
        on the <Link href="/investors">investors page</Link>.
      </p>

      <h2>Cost for growing correspondents</h2>
      <p>
        Ratesboard charges on locked volume, with unlimited investors, products and users, so a
        community lender can run real best execution without paying per seat. See{" "}
        <Link href="/pricing-engine-cost">what a pricing engine costs</Link>.
      </p>

      <div className="guide-callout">
        <p>
          <strong>Price, lock and sell in one engine.</strong> Ratesboard prices every investor you
          sell to and shows its work on every one. <Link href="/contact">Request a demo</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
