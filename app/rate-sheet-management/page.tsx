import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle, type GuideFaq } from "@/components/GuideArticle";
import { RateSheetFlowDiagram, GuideShot } from "@/components/GuideFigures";
import { guideFor } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

const guide = guideFor("/rate-sheet-management");

export const metadata: Metadata = pageMetadata({
  title: "Mortgage rate sheet management",
  description: guide.description,
  path: guide.path,
  shareTitle: "Mortgage rate sheet management software | Ratesboard",
});

const faqs: GuideFaq[] = [
  {
    q: "What is a mortgage rate sheet?",
    a: "A rate sheet is an investor's or lender's daily list of base prices for each rate and lock period, by product, plus the adjustment grids that change the price for loan traits such as credit score, LTV, loan amount, occupancy and state.",
  },
  {
    q: "How often do rate sheets change?",
    a: "Most investors publish a new sheet every business day, and many reprice during the day when the market moves. A pricing engine needs to know which sheet is live at every moment.",
  },
  {
    q: "Can Ratesboard read PDF rate sheets?",
    a: "Yes. Ratesboard's assistant reads investor and portfolio sheets in spreadsheets and PDFs, finds every rate table and adjustment as printed and asks when something is unclear. Nothing publishes until you confirm it.",
  },
];

export default function RateSheetManagementPage() {
  return (
    <GuideArticle
      guide={guide}
      lead="Every price a lender quotes starts with a rate sheet. Getting sheets into the pricing engine quickly and correctly is the first job of any PPE, and the one that breaks most often."
      faqs={faqs}
    >
      <h2>What rate sheet management covers</h2>
      <p>
        <strong>Mortgage rate sheet management</strong> is the work of getting each investor&apos;s
        and your own portfolio&apos;s rate sheets into the{" "}
        <Link href="/mortgage-pricing-engine">pricing engine</Link>, checking them, and making sure
        loans always price against the right version. It covers:
      </p>
      <ul>
        <li>
          <strong>Ingestion:</strong> reading base price tables and adjustment grids from
          spreadsheets and PDFs.
        </li>
        <li>
          <strong>Mapping:</strong> linking each table to the right products, lock periods and loan
          fields.
        </li>
        <li>
          <strong>Versions:</strong> knowing which sheet is live, keeping the history, and retiring
          old ones.
        </li>
        <li>
          <strong>Reprices:</strong> getting a midday reprice live before loan officers lock at the
          old price.
        </li>
      </ul>

      <RateSheetFlowDiagram />

      <h2>Why it is hard</h2>
      <p>
        Every investor formats its sheet differently, and formats change without notice. A mapping
        that worked yesterday can quietly put an adjustment in the wrong column today. When a vendor
        owns the mapping, adding an investor or fixing a broken sheet waits in their queue. When a
        lender owns it in spreadsheets, it depends on one or two people who know the files.
      </p>

      <h2>How Ratesboard handles rate sheets</h2>
      <ol>
        <li>
          <strong>Upload the sheet</strong> as a spreadsheet or PDF, from an investor or your own
          portfolio.
        </li>
        <li>
          <strong>The assistant reads it,</strong> finding every rate table and adjustment as
          printed, and links them to your products.
        </li>
        <li>
          <strong>It asks when something is unclear</strong> instead of guessing.
        </li>
        <li>
          <strong>You confirm it.</strong> Nothing publishes until you do. Drafts, releases and test
          environments come before production.
        </li>
        <li>
          <strong>Every price traces back</strong> to the table and row it came from, in the price
          breakdown.
        </li>
      </ol>

      <GuideShot shot="priceALoanTrayPanel">
        <strong>Every price names its sheet.</strong> The Review pricing tray shows the rate sheet a
        price came from, next to the full breakdown. Sample data.
      </GuideShot>

      <h2>Rate sheets and the lock desk</h2>
      <p>
        Sheet timing matters at the lock. Ratesboard can stop a lock for review when the market
        moved since the sheet was published, or when an investor has pricing on hold or a newer
        sheet is received but not yet live. Read more about the{" "}
        <Link href="/lock-desk">lock desk</Link>.
      </p>

      <h2>What to ask a vendor</h2>
      <ul>
        <li>Who maps a new investor, and how long does it take?</li>
        <li>What happens when a sheet&apos;s format changes?</li>
        <li>How fast is a midday reprice live?</li>
        <li>Can you trace any price to the sheet row it came from?</li>
      </ul>

      <div className="guide-callout">
        <p>
          <strong>Every rate sheet in, fast, and checked against the source.</strong> Ratesboard
          reads your investor and portfolio sheets and shows where every price came from.{" "}
          <Link href="/contact">Bring a sheet to the demo</Link>.
        </p>
      </div>
    </GuideArticle>
  );
}
