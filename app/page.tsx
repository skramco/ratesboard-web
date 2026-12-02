import Link from "next/link";
import { DynamicRuleDemo } from "@/components/home/DynamicRuleDemo";
import { HomePriceCalc } from "@/components/home/HomePriceCalc";
import { MarginLayersDemo } from "@/components/home/MarginLayersDemo";
import { NearMissDemo } from "@/components/home/NearMissDemo";
import { ProductShot } from "@/components/ProductShot";
import { RateSheetWorkbenchPreview } from "@/components/RateSheetWorkbenchPreview";
import {
  ADDON_BP,
  BASE_BP,
  MONTHLY_PRICE_CAP,
  formatBasisPoints,
  formatUsd,
} from "@/lib/pricing";
import { SHOTS } from "@/lib/product-shots";

const MINUS = "−";
const fullAddOnBp = BASE_BP + ADDON_BP * 2;

/** Sample price breakdown. Price in points, adjustment in bp. Every number here is illustrative. */
type BreakdownLine = {
  label: string;
  source: string;
  bp: number | null;
  price: string;
  desk?: boolean;
};

const breakdown: BreakdownLine[] = [
  { label: "Base price", source: "Harbor Wholesale sheet, Dec 2 · row 9", bp: null, price: "101.250" },
  { label: "FICO 740 to 759 × LTV 80 to 85", source: "LLPA grid · cell D6", bp: -37.5, price: `${MINUS}0.375` },
  { label: "Loan amount $400k to $500k", source: "Investor adjustment · loan amount", bp: 12.5, price: "+0.125" },
  { label: "State: TX", source: "Investor adjustment · state", bp: -5, price: `${MINUS}0.050` },
  { label: "45-day lock", source: "Lock period · 45 vs 30", bp: -12.5, price: `${MINUS}0.125` },
  { label: "Retail margin", source: "Your pricing policy · Retail", bp: -75, price: `${MINUS}0.750`, desk: true },
  { label: "Austin branch concession", source: "Approved by lock desk", bp: 12.5, price: "+0.125", desk: true },
];

const heroBreakdown = [
  { label: "Base price, Conv 30 Fixed 6.375%", price: "101.250", sign: 0 },
  { label: "FICO 740 to 759 × LTV 80 to 85", price: `${MINUS}0.375`, sign: -1 },
  { label: "Loan amount $400k to $500k", price: "+0.125", sign: 1 },
  { label: "45-day lock", price: `${MINUS}0.125`, sign: -1 },
  { label: "State, margin and concession", price: `${MINUS}0.675`, sign: -1 },
];

const capitalMarkets = [
  {
    title: "No leaked basis points",
    body: "Every lock shows target margin, actual margin and the gap, with concessions and absorbed LLPAs counted as cost, before anyone approves.",
  },
  {
    title: "Margin protected automatically",
    body: "Locks that run short of target, follow a market move or hit an investor on hold stop for review. Clean locks go straight through.",
  },
  {
    title: "Concessions that pay for themselves",
    body: "Exceptions climb your organization with bp and dollar limits. Approvers can counter instead of saying yes to the full ask.",
  },
  {
    title: "Price sharper where it wins",
    body: "Tighten margin by channel, branch, product or loan officer where you compete, and hold it everywhere else.",
  },
];

const comparison = [
  {
    topic: "Final price",
    typical: "A price and a short list of adjustments",
    ours: "Every bp on its own line, with its source, adding up to the price",
  },
  {
    topic: "Rate sheets",
    typical: "Mapped by the vendor or by hand",
    ours: "Read by an assistant, confirmed by you, step by step",
  },
  {
    topic: "Ineligible products",
    typical: "Hidden or marked with a reason code",
    ours: "The one change that makes it eligible, and the price after it",
  },
  {
    topic: "Pricing rules",
    typical: "A fixed list of fields",
    ours: "Any field on the loan, including your own",
  },
  {
    topic: "Guidelines",
    typical: "PDFs in another tab",
    ours: "Searchable, with answers that cite the page",
  },
  {
    topic: "Lock desk",
    typical: "Approvals by email and a margin report the next day",
    ours: "Margin against target on every lock, review triggers and approval chains",
  },
  {
    topic: "Cost",
    typical: "Per seat, quoted after a sales call",
    ours: `${formatBasisPoints(BASE_BP)} of locked volume, published, capped at ${formatUsd(MONTHLY_PRICE_CAP)} a month`,
  },
];

function bpText(bp: number): string {
  return `${bp < 0 ? MINUS : "+"}${Math.abs(bp).toFixed(1)} bp`;
}

function signClass(n: number): string {
  if (n < 0) return "num is-neg";
  if (n > 0) return "num is-pos";
  return "num";
}

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__copy">
          <span className="hero__eyebrow">Mortgage pricing engine and lock desk</span>
          <h1>The pricing engine that shows its work.</h1>
          <p className="hero__lead">
            Ratesboard reads your investor and portfolio rate sheets, prices any loan scenario with AI, and
            lists every adjustment behind the final price, down to the basis point. Our own price is public
            too.
          </p>
          <div className="hero__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/contact" className="btn btn--secondary">
              Start free for 30 days
            </Link>
          </div>
          <p className="home-hero__starter">
            Starter is free for 30 days with 1 investor and 5 products. No card needed.{" "}
            <Link href="/pricing" className="hero__link">
              See pricing <span aria-hidden="true">→</span>
            </Link>
          </p>
          <ul className="home-hero__proof" aria-label="Pricing at a glance">
            <li>
              <strong>{formatBasisPoints(BASE_BP)}</strong> of locked volume
            </li>
            <li>
              <strong>Billed once</strong> per loan
            </li>
            <li>
              <strong>Capped</strong> at {formatUsd(MONTHLY_PRICE_CAP)} a month
            </li>
            <li>
              <strong>Unlimited</strong> users, investors and products
            </li>
          </ul>
        </div>
        <div className="container home-hero__media">
          <ProductShot
            shot={SHOTS.priceALoanLadder}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="product-shot--hero"
          />
          <div className="ledger home-hero__ledger" role="figure" aria-label="Sample price breakdown">
            <div className="ledger__head">
              <strong>Price breakdown</strong>
              <span className="illus">Illustrative</span>
            </div>
            <ul className="ledger__rows">
              {heroBreakdown.map((line) => (
                <li key={line.label}>
                  <span>{line.label}</span>
                  <span className={signClass(line.sign)}>{line.price}</span>
                </li>
              ))}
            </ul>
            <div className="ledger__total">
              <span>Final price</span>
              <span className="num">100.200</span>
            </div>
            <div className="ledger__check">
              <span>Lines add to the price</span>
              <span>Unexplained 0.0 bp</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy home-sec home-cm">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">For capital markets and the lock desk</p>
            <h2>Keep every basis point you earn. Win the loans you want.</h2>
            <p className="section__intro">
              Ratesboard is built from the lock desk out to protect margin on every lock and price sharper where it
              wins business. Secondary decides the margins, the triggers and who can give away what, and every lock
              is held to it.
            </p>
          </div>
          <div className="home-cm__grid">
            {capitalMarkets.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="home-cm__actions">
            <Link href="/lock-desk" className="btn btn--primary">
              See the lock desk
            </Link>
            <Link href="/lock-policy" className="btn btn--ghost-light">
              See lock policy
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-sec" id="product">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Rate sheet ingestion</p>
            <h2>Every rate sheet in, fast, and checked against the source.</h2>
            <p className="section__intro">
              Upload an investor or portfolio rate sheet as a spreadsheet or PDF. The assistant finds every
              rate table and adjustment as printed, links them to your products and asks when something is
              unclear. Nothing publishes until you confirm it.
            </p>
            <ul className="check-list check-list--light">
              <li>Investor and portfolio sheets, spreadsheets and PDFs</li>
              <li>Every price traces back to the table and row it came from</li>
              <li>Drafts, releases and test environments before production</li>
            </ul>
          </div>
          <RateSheetWorkbenchPreview />
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container split split--media-first">
          <div className="demo-panel">
            <div className="demo-panel__cap">
              <span>Scenario</span>
              <span className="illus">Illustrative</span>
            </div>
            <p className="scenario__ask">
              720 FICO, $640k purchase in Austin, 10% down, single family, 45-day lock
            </p>
            <ul className="scenario__chips" aria-label="Fields filled from the scenario">
              <li>
                FICO <b className="num">720</b>
              </li>
              <li>
                Loan <b className="num">$640,000</b>
              </li>
              <li>
                LTV <b className="num">90%</b>
              </li>
              <li>
                Purpose <b>Purchase</b>
              </li>
              <li>
                State <b>TX</b>
              </li>
              <li>
                Lock <b className="num">45 days</b>
              </li>
              <li className="scenario__assumed">Assumed: primary residence</li>
            </ul>
            <div className="scenario__answer">
              <p>
                <strong>Priced 9 eligible products.</strong> Closest to par:
              </p>
              <ul className="scenario__ladder">
                <li>
                  <span>Conv 30 Fixed</span>
                  <span className="num">6.500%</span>
                  <span className="num">100.040</span>
                </li>
                <li>
                  <span>FHA 30 Fixed</span>
                  <span className="num">6.125%</span>
                  <span className="num">99.980</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="split__copy">
            <p className="section__eyebrow">AI scenario pricing</p>
            <h2>Describe the loan in plain words. Get it priced.</h2>
            <p className="section__intro">
              Type the scenario the way a loan officer would say it. Ratesboard fills in the loan fields,
              prices every eligible product, and shows each assumption it made so you can change it before
              you trust the number.
            </p>
            <ul className="check-list check-list--light">
              <li>Assumptions are flagged, never hidden</li>
              <li>Same engine, same rate sheets as a manual quote</li>
              <li>Edit any field and the price updates</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section home-sec">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Price breakdown</p>
            <h2>Every basis point, on the screen.</h2>
            <p className="section__intro">
              The final price is a list you can read, not a number you take on faith. Base price, every LLPA
              and investor adjustment, your margin, concessions and comp each get their own line with their
              source. The lines add up to the price, every time.
            </p>
            <ul className="check-list check-list--light">
              <li>Each line shows where it came from</li>
              <li>Margin and concessions stay on the lock desk view</li>
              <li>The same breakdown prints on the lock confirmation</li>
            </ul>
          </div>
          <div className="ledger ledger--wide" role="figure" aria-label="Sample price breakdown with sources">
            <div className="ledger__head">
              <strong>Conv 30 Fixed · 6.375% · 45 days</strong>
              <span className="illus">Illustrative</span>
            </div>
            <ul className="ledger__rows">
              {breakdown.map((line) => (
                <li key={line.label} className={line.desk ? "is-desk" : undefined}>
                  <span>
                    {line.label}
                    {line.desk ? <span className="ledger__tag">Desk</span> : null}
                  </span>
                  <span className={line.bp === null ? "ledger__bp" : `ledger__bp ${signClass(line.bp)}`}>
                    {line.bp === null ? "" : bpText(line.bp)}
                  </span>
                  <span className={line.bp === null ? "num" : signClass(line.bp)}>{line.price}</span>
                  <span className="ledger__src">{line.source}</span>
                </li>
              ))}
            </ul>
            <div className="ledger__total">
              <span>Final price</span>
              <span className="num">100.200</span>
            </div>
            <div className="ledger__check">
              <span>Adjustments {MINUS}105.0 bp</span>
              <span>Unexplained 0.0 bp</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container split split--media-first">
          <MarginLayersDemo />
          <div className="split__copy">
            <p className="section__eyebrow">Granularity</p>
            <h2>Price at any level. Go as deep as your policy goes.</h2>
            <p className="section__intro">
              Set pricing and margin for the company, then refine it by channel, branch, investor, product,
              loan officer or any mix of them. Add as many layers as you need. Each one is its own line in
              the breakdown, so going deeper never makes the price harder to explain.
            </p>
            <ul className="check-list check-list--light">
              <li>Unlimited layers</li>
              <li>Changes go into a draft and go live when you publish</li>
              <li>See which layers touched any loan</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section home-sec">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Dynamic pricing</p>
            <h2>Pricing that responds to any field on the loan.</h2>
            <p className="section__intro">
              Write a pricing rule against any field on the loan, including fields you define yourself, and
              pricing follows it. Change the field and the price, the eligibility and the breakdown change
              with it. No waiting on a vendor to add a field.
            </p>
            <ul className="check-list check-list--light">
              <li>Any loan field, including your own</li>
              <li>Rules are versioned with your releases</li>
              <li>Test a rule on real scenarios before it goes live</li>
            </ul>
          </div>
          <DynamicRuleDemo />
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container split split--media-first">
          <NearMissDemo />
          <div className="split__copy">
            <p className="section__eyebrow">Near miss eligibility</p>
            <h2>See what the borrower is one change away from.</h2>
            <p className="section__intro">
              When a product is out of reach, Ratesboard tells you why and what would change it. Lower the
              loan amount, pick a different lock period or add a co-borrower, and see the exact rate and
              price that opens up before the loan officer makes the call.
            </p>
            <ul className="check-list check-list--light">
              <li>The rule that failed, in plain words</li>
              <li>The smallest change that fixes it</li>
              <li>The price after the change, side by side</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section home-sec">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Guideline search</p>
            <h2>Search every guideline you sell to, and see the page it came from.</h2>
            <p className="section__intro">
              Load your investor and agency guides once. Ratesboard indexes the full text, so a plain question
              gets an answer with the guide, section and page it came from. Your team stops hunting through
              PDFs in another tab.
            </p>
            <ul className="check-list check-list--light">
              <li>Full-text index of every guide you load</li>
              <li>Answers cite the guide, section and page</li>
              <li>Says where it looked, even when the answer is no</li>
            </ul>
          </div>
          <div className="demo-panel">
            <div className="demo-panel__cap">
              <span>Guidelines</span>
              <span className="illus">Illustrative</span>
            </div>
            <div className="gsearch__box">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span>Max LTV for a second home in a non-warrantable condo?</span>
            </div>
            <p className="gsearch__answer">
              <strong>75% at Investor A and 70% at Investor D.</strong> Investor B and Investor C do not allow
              it for second homes.
            </p>
            <ol className="gsearch__cites">
              <li>
                <span className="gsearch__where">
                  Investor A Seller Guide · §4.2.3 Condominium projects · p. 118
                </span>
                <q>Second homes in non-warrantable projects are limited to 75% LTV/CLTV.</q>
              </li>
              <li>
                <span className="gsearch__where">Investor D Correspondent Guide · §7.14 · p. 302</span>
                <q>Maximum LTV 70% for second homes in projects not meeting warrantability.</q>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section section--navy home-sec" id="pricing">
        <div className="container">
          <p className="section__eyebrow">Pricing</p>
          <h2>Our price is public. Here it is.</h2>
          <p className="section__intro">
            Most pricing engines make you sit through a sales call to learn what they cost. Ratesboard charges
            a fraction of a basis point on the loans you lock, once per loan, with a monthly cap. Users,
            investors and products are unlimited.
          </p>
          <div className="home-price">
            <div>
              <span>Starter</span>
              <strong className="num">$0</strong>
              <p>Free for 30 days with 1 investor and 5 products.</p>
            </div>
            <div>
              <span>Platform</span>
              <strong className="num">{formatBasisPoints(BASE_BP)}</strong>
              <p>Of locked volume. Unlimited users, investors and products.</p>
            </div>
            <div>
              <span>Add-ons</span>
              <strong className="num">+{formatBasisPoints(ADDON_BP)}</strong>
              <p>Each for API access and LOS integrations. With both, {formatBasisPoints(fullAddOnBp)}.</p>
            </div>
            <div>
              <span>Billing</span>
              <strong className="num">Once</strong>
              <p>Per loan, on the initial lock. Capped at {formatUsd(MONTHLY_PRICE_CAP)} a month.</p>
            </div>
          </div>
          <HomePriceCalc />
          <div className="home-price__actions">
            <Link href="/pricing" className="btn btn--primary">
              See full pricing
            </Link>
            <Link href="/contact" className="btn btn--ghost-light">
              Start free for 30 days
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">What is different</p>
            <h2>Same job. A different kind of engine.</h2>
            <p className="section__intro">If you have run a pricing engine before, this is what changes.</p>
          </div>
          <div className="compare" role="table" aria-label="A typical pricing engine compared with Ratesboard">
            <div className="compare__row compare__head" role="row">
              <div role="columnheader">
                <span className="pricing-sr">Topic</span>
              </div>
              <div className="compare__them" role="columnheader">
                Typical pricing engine
              </div>
              <div className="compare__us" role="columnheader">
                Ratesboard
              </div>
            </div>
            {comparison.map((row) => (
              <div className="compare__row" role="row" key={row.topic}>
                <div className="compare__topic" role="rowheader">
                  {row.topic}
                </div>
                <div className="compare__them" role="cell">
                  <span className="compare__label">Typical</span>
                  {row.typical}
                </div>
                <div className="compare__us" role="cell">
                  <span className="compare__label">Ratesboard</span>
                  {row.ours}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted home-sec" id="more">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">Also in Ratesboard</p>
            <h2>From the price to the lock</h2>
          </div>
          <div className="also-grid">
            <Link href="/lock-desk" className="also-card">
              <ProductShot
                shot={SHOTS.lockDeskDetail}
                sizes="(min-width: 1024px) 340px, 100vw"
                className="product-shot--thumb"
              />
              <h3>Lock desk</h3>
              <p>
                The loan officer&apos;s price and the investor&apos;s sell price side by side, with margin,
                concessions and approvals.
              </p>
              <span className="also-card__go">
                See the lock desk <span aria-hidden="true">→</span>
              </span>
            </Link>
            <Link href="/lock-policy" className="also-card">
              <ProductShot
                shot={SHOTS.lockPolicyOvernight}
                sizes="(min-width: 1024px) 340px, 100vw"
                className="product-shot--thumb"
              />
              <h3>Lock policy</h3>
              <p>Floats, relocks, extensions, float downs and Overnight, written once by channel.</p>
              <span className="also-card__go">
                See lock policy <span aria-hidden="true">→</span>
              </span>
            </Link>
            <Link href="/platform" className="also-card">
              <ProductShot
                shot={SHOTS.embedDesktop}
                sizes="(min-width: 1024px) 340px, 100vw"
                className="product-shot--thumb"
              />
              <h3>Rates on your website</h3>
              <p>Live pricing in your colors, font and logo, from one embed code.</p>
              <span className="also-card__go">
                See the product <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container cta-band">
          <h2>See your own rate sheet priced, line by line.</h2>
          <p>
            Send us one investor rate sheet. We will load it and walk your team through every basis point on
            your own products.
          </p>
          <div className="cta-band__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/contact" className="btn btn--ghost-light">
              Start free for 30 days
            </Link>
          </div>
        </div>
      </section>

      <div className="home-mobile-cta">
        <Link href="/contact" className="btn btn--secondary">
          Start free
        </Link>
        <Link href="/contact" className="btn btn--primary">
          Request a demo
        </Link>
      </div>
    </>
  );
}
