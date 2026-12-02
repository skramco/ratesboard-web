import Link from "next/link";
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

const loanSteps = [
  {
    label: "Price",
    title: "Every rate, every investor",
    body: "Enter the loan once. See each product's rate ladder with closest to par, points, cost or credit, and P&I.",
    shot: SHOTS.rateLadder,
  },
  {
    label: "Review",
    title: "Save, float or lock",
    body: "Check the loan, the price breakdown and LO comp, then save the scenario, assign and float it, or request the lock.",
    shot: SHOTS.reviewAndLock,
  },
  {
    label: "Confirm",
    title: "A confirmation for every lock",
    body: "Rate, price, expiration, rate sheet and every adjustment, ready to print or email.",
    shot: SHOTS.lockConfirmation,
  },
  {
    label: "Track",
    title: "One pipeline",
    body: "Saved scenarios, floating loans and locks in one list, each one a click from its confirmation.",
    shot: SHOTS.pipeline,
  },
];

const lockPolicyAreas = [
  "Floats",
  "Initial locks",
  "Reprice",
  "Relock",
  "Extensions",
  "Program change",
  "Float downs",
  "Overnight",
  "Price exceptions",
  "Desk operations",
];

const fullAddOnBp = BASE_BP + ADDON_BP * 2;

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__copy">
          <span className="hero__eyebrow">Mortgage pricing engine</span>
          <h1>Price every loan across your investors. Lock it with one review.</h1>
          <p className="hero__lead">
            Ratesboard prices each eligible product against every investor you sell to, shows the full
            rate ladder, and takes the loan from quote to lock request to confirmation. Your lock desk
            sees the margin. Your loan officers never do.
          </p>
          <div className="hero__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/pricing" className="hero__link">
              See pricing <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="home-hero__proof" aria-label="Pricing at a glance">
            <li>
              <strong>{formatBasisPoints(BASE_BP)}</strong> of locked volume
            </li>
            <li>
              <strong>Billed once</strong> per loan
            </li>
            <li>
              <strong>Unlimited</strong> users, investors and products
            </li>
          </ul>
        </div>
        <div className="container">
          <ProductShot
            shot={SHOTS.priceALoanLadder}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="product-shot--hero"
          />
        </div>
      </section>

      <section className="section section--muted" id="product">
        <div className="container">
          <p className="section__eyebrow">From price to lock</p>
          <h2>Follow one loan through Ratesboard</h2>
          <ol className="loan-steps">
            {loanSteps.map((step, index) => (
              <li key={step.label} className="loan-step">
                <span className="loan-step__label">
                  {index + 1} · {step.label}
                </span>
                <ProductShot
                  shot={step.shot}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                  className="product-shot--thumb"
                />
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--navy" id="lock-desk">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">For the lock desk</p>
            <h2>See both sides of every lock before you approve it</h2>
            <p className="section__intro">
              The loan officer&apos;s price on the left, the investor&apos;s sell price on the right, and
              the margin you set against the margin you will make. Concessions, pickups, hedge cost
              and LLPAs not passed through are each a line.
            </p>
            <ul className="check-list">
              <li>Queue by Needs action, Concessions, Off set margin and Expiring</li>
              <li>Approval levels, so a concession goes to the right person</li>
              <li>Desk notes and a full audit of every decision</li>
              <li>Margin stays on the desk. Loan officer screens never show it.</li>
            </ul>
          </div>
          <ProductShot shot={SHOTS.lockDeskDetail} className="product-shot--on-navy" />
        </div>
      </section>

      <section className="section" id="lock-policy">
        <div className="container split split--media-first">
          <ProductShot shot={SHOTS.lockPolicyOvernight} />
          <div className="split__copy">
            <p className="section__eyebrow">Lock policy</p>
            <h2>Write your lock rules once, by channel</h2>
            <p className="section__intro">
              Set a company default, then add scoped versions for the loans that need something
              different. Changes go into a draft and go live when you publish them.
            </p>
            <div className="pill-row pill-row--tight">
              {lockPolicyAreas.map((area) => (
                <span key={area} className="pill">
                  {area}
                </span>
              ))}
            </div>
            <p className="split__note">
              Retail, Wholesale and Non-delegated correspondent each get their own settings.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--muted" id="website-rates">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Rates on your website</p>
            <h2>Put live pricing on your own site, in your brand</h2>
            <p className="section__intro">
              Choose your colors, font, logo and the button that sends a borrower on. Paste one embed
              code. Borrowers see rate, points, cost and payment, never investors or margins.
            </p>
            <ul className="check-list">
              <li>Sizes itself to your page</li>
              <li>Same engine and rate sheets as your loan officers</li>
              <li>&quot;Apply now&quot; goes wherever you choose</li>
            </ul>
          </div>
          <div className="embed-pair">
            <ProductShot shot={SHOTS.embedDesktop} />
            <ProductShot
              shot={SHOTS.embedPhone}
              sizes="(min-width: 1024px) 180px, 34vw"
              className="product-shot--phone"
            />
          </div>
        </div>
      </section>

      <section className="section" id="rate-sheets">
        <div className="container split split--media-first">
          <RateSheetWorkbenchPreview />
          <div className="split__copy">
            <p className="section__eyebrow">Rate sheets</p>
            <h2>An assistant reads your investors&apos; sheets. You confirm each step.</h2>
            <p className="section__intro">
              Upload an investor&apos;s rate sheet. The assistant finds every rate table and adjustment
              as printed, links them to products, and asks when something is unclear. Nothing
              publishes until you confirm it.
            </p>
            <ul className="check-list check-list--light">
              <li>Spreadsheets and PDFs</li>
              <li>Each step saved, so you can stop and come back</li>
              <li>Drafts, releases and test environments before production</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--muted" id="pricing">
        <div className="container">
          <p className="section__eyebrow">Pricing</p>
          <h2>Pay for locks, not seats</h2>
          <div className="price-strip">
            <div className="price-strip__item">
              <span>Starter</span>
              <strong>$0</strong>
              <p>Free for 30 days with 1 investor and 5 products.</p>
            </div>
            <div className="price-strip__item">
              <span>Platform</span>
              <strong>{formatBasisPoints(BASE_BP)}</strong>
              <p>Of locked volume. Unlimited users, investors and products.</p>
            </div>
            <div className="price-strip__item">
              <span>Add-ons</span>
              <strong>+{formatBasisPoints(ADDON_BP)}</strong>
              <p>
                Each for API access and LOS integrations. With both, {formatBasisPoints(fullAddOnBp)}.
              </p>
            </div>
            <div className="price-strip__item">
              <span>Billing</span>
              <strong>Once</strong>
              <p>
                Per loan, on the initial lock. Capped at {formatUsd(MONTHLY_PRICE_CAP)} a month.
              </p>
            </div>
          </div>
          <p className="price-strip__actions">
            <Link href="/pricing" className="btn btn--primary">
              See the calculator
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container cta-band">
          <h2>See your own investors priced in Ratesboard</h2>
          <p>
            Send us one rate sheet. We&apos;ll load it and walk your team through price, review and lock
            on your products.
          </p>
          <div className="cta-band__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/pricing" className="btn btn--ghost-light">
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
