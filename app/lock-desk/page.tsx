import type { Metadata } from "next";
import { HedgeProviderBand } from "@/components/HedgeProviderBand";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ProductShot } from "@/components/ProductShot";
import { SHOTS } from "@/lib/product-shots";

export const metadata: Metadata = pageMetadata({
  title: "Mortgage lock desk software",
  description:
    "A lock desk built to protect every basis point: margin against target on every lock, automatic review triggers, approval chains for concessions, and granular margin to price sharper where you compete.",
  path: "/lock-desk",
});

const MINUS = "−";

const outcomes = [
  {
    title: "Secure every basis point",
    body: "Each lock shows its target margin, its actual margin after concessions and exceptions, and the gap. Set how far short a lock can be before it stops for review.",
  },
  {
    title: "Price sharper where it wins",
    body: "Set margin by channel, branch, investor, product or loan officer. Tighten where you compete, hold margin where you don't, and see every layer in the price breakdown.",
  },
  {
    title: "Stop the locks that lose money",
    body: "Review triggers catch margin below target, a market move since the sheet was published, an investor with pricing on hold or a newer sheet pending, and loans missing required milestones. Everything else locks without waiting on a person.",
  },
  {
    title: "Concessions that pay for themselves",
    body: "Price exceptions route through your organization first, then to the desk. Each level has a bp band and a dollar limit, and approvers can counter instead of granting the full ask. Every step is recorded.",
  },
  {
    title: "No losses on stale prices",
    body: "Open the desk when the first or last investor sheet publishes, honor investor cutoffs, and handle after-hours requests with your Overnight rules, so nobody locks yesterday's price into today's market.",
  },
  {
    title: "Both sides of the trade on one screen",
    body: "The loan officer's price on the left, the investor sell side on the right: investor base price, hedge cost, expected pickups, LLPAs you absorbed and concessions, each on its own line.",
  },

];

const triggers = [
  { name: "Margin below target", detail: "More than 5 bp short, or below zero" },
  { name: "Market moved since the sheet", detail: "10-year Treasury, UMBS or GNMA coupon past your threshold" },
  { name: "Investor pricing on hold", detail: "Or a newer sheet received and not yet live" },
  { name: "Loan milestones missing", detail: "The milestones you require before a lock" },
  { name: "Past the investor cutoff", detail: "Held for Overnight, sent to review, or not offered" },
  { name: "Lock volume cap reached", detail: "Per loan officer, organization or channel" },
  { name: "Hedge coverage out of range", detail: "When a lock would push coverage past your band", soon: true },
];

const roles = [
  {
    name: "Head of secondary",
    body: "Sets target margins, review triggers and approval bands. Sees margin on every lock and every exception across channels.",
  },
  {
    name: "Lock desk manager",
    body: "Opens or closes the desk, approves the larger exceptions and handles escalations from the analysts.",
  },
  {
    name: "Lock desk analyst",
    body: "Works the queue by Needs action, Concessions, Off set margin and Expiring, within the authority level you give them.",
  },
  {
    name: "Loan officers and brokers",
    body: "Request locks and exceptions and accept or decline counter-offers. They never see margin.",
  },
];

export default function LockDeskPage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__copy">
          <span className="hero__eyebrow">For capital markets and the lock desk</span>
          <h1>Protect every basis point on every lock.</h1>
          <p className="hero__lead">
            Ratesboard shows your desk the margin on every lock against the target you set, stops the locks that
            would leak it, and routes every concession through a chain of authority you control. You keep more of
            every loan and price sharper where it wins business.
          </p>
          <div className="hero__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/lock-policy" className="hero__link">
              See lock policy <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="container">
          <ProductShot
            shot={SHOTS.lockDeskQueue}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="product-shot--hero product-shot--plain"
          />
        </div>
      </section>

      <section className="section home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">Why capital markets picks Ratesboard</p>
            <h2>Built for the people who own the pipeline&apos;s profit</h2>
            <p className="section__intro">
              Pricing engines are usually built for loan officers. Ratesboard is built from the desk out, so secondary
              sets the rules, every basis point is accounted for, and the system enforces it on every lock.
            </p>
          </div>
          <div className="value-grid">
            {outcomes.map((item) => (
              <article key={item.title} className="value-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy home-sec">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Both sides of every lock</p>
            <h2>See the buy side and the sell side before you approve</h2>
            <p className="section__intro">
              The loan officer&apos;s price on the left, the investor&apos;s sell price on the right, and the
              margin you set against the margin you will make. Approve, hold or deny from the same screen.
            </p>
            <ul className="check-list">
              <li>Investor base price, hedge cost and expected pickups on their own lines</li>
              <li>Concessions and LLPAs you absorbed, shown as cost</li>
              <li>Best efforts or mandatory, per lock</li>
              <li>Every approval, counter-offer and desk note logged with who, when and why</li>
            </ul>
          </div>
          <ProductShot shot={SHOTS.lockDeskDetail} className="product-shot--on-navy" />
        </div>
      </section>

      <section className="section home-sec">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Margin check</p>
            <h2>Every lock measured against the margin you meant to make</h2>
            <p className="section__intro">
              At lock request, Ratesboard adds every margin and profit adjustment that applied, after concessions
              and price exceptions, and compares it with the margin your policy would have given the loan. Short by
              more than your threshold, and it goes to the desk with the gap on screen.
            </p>
            <ul className="check-list check-list--light">
              <li>Target, actual and shortfall on every lock in the queue</li>
              <li>Thresholds by channel, product or any segment</li>
              <li>Negative margin can always require review</li>
            </ul>
          </div>
          <div className="ledger" role="figure" aria-label="Sample margin check on a lock request">
            <div className="ledger__head">
              <strong>Lock request · Conv 30 Fixed · Retail</strong>
              <span className="illus">Illustrative</span>
            </div>
            <ul className="ledger__rows">
              <li>
                <span>Target margin (Retail policy)</span>
                <span className="num">75.0 bp</span>
              </li>
              <li>
                <span>Branch concession</span>
                <span className="num is-neg">{MINUS}12.5 bp</span>
              </li>
              <li>
                <span>Price exception requested</span>
                <span className="num is-neg">{MINUS}12.5 bp</span>
              </li>
              <li>
                <span>Actual margin</span>
                <span className="num">50.0 bp</span>
              </li>
              <li>
                <span>Review threshold</span>
                <span className="num">5.0 bp short</span>
              </li>
            </ul>
            <div className="ledger__total">
              <span>Shortfall</span>
              <span className="num">25.0 bp</span>
            </div>
            <div className="ledger__check ledger__check--warn">
              <span>Sent to desk review</span>
              <span>Level 2 approval</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">Review triggers</p>
            <h2>Only the locks that need a person reach one</h2>
            <p className="section__intro">
              Turn on the triggers you want, set their thresholds and scope them by channel or segment. A lock that
              trips one lands in the queue with the reason. The rest confirm on their own.
            </p>
          </div>
          <ul className="trigger-list">
            {triggers.map((trigger) => (
              <li key={trigger.name}>
                <strong>
                  {trigger.name}
                  {"soon" in trigger && trigger.soon ? <span className="soon-pill">Coming soon</span> : null}
                </strong>
                <span>{trigger.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HedgeProviderBand variant="navy" />

      <section className="section home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">Roles and authority</p>
            <h2>The right decision at the right level</h2>
            <p className="section__intro">
              Give each person the authority their job needs. Margin stays with the roles that should see it.
            </p>
          </div>
          <div className="value-grid value-grid--4">
            {roles.map((role) => (
              <article key={role.name} className="value-card">
                <h3>{role.name}</h3>
                <p>{role.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container split split--media-first">
          <ProductShot shot={SHOTS.lockPolicyOvernight} />
          <div className="split__copy">
            <p className="section__eyebrow">Lock policy</p>
            <h2>The rules behind the desk, written once</h2>
            <p className="section__intro">
              Floats, relocks, extensions, program changes, float downs, Overnight and price exceptions are set in
              lock policy, by channel, and enforced on every lock.
            </p>
            <Link href="/lock-policy" className="btn btn--secondary">
              See lock policy
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container cta-band">
          <h2>See your own desk in Ratesboard</h2>
          <p>
            Send us your lock policy and one rate sheet. We will set up your review triggers and approval bands and
            walk your desk through a day of locks.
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
