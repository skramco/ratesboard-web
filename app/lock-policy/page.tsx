import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ProductShot } from "@/components/ProductShot";
import { SHOTS } from "@/lib/product-shots";

export const metadata: Metadata = pageMetadata({
  title: "Mortgage lock policy",
  description:
    "Lock policy that protects margin: floats, initial locks, reprice, relock, extensions, program change, float downs, Overnight, price exceptions and desk operations, by channel.",
  path: "/lock-policy",
});

const areas = [
  {
    name: "Floats",
    body: "Whether loans can float without a lock, how long a float stays registered, and how long a quote can be locked before it is priced again.",
  },
  {
    name: "Initial locks",
    body: "Loan milestones required to lock, review triggers, lock term padding, volume caps and what happens after each investor's cutoff.",
  },
  {
    name: "Reprice",
    body: "Which loan changes reprice a lock, whether to hold the rate or the price, both ways or worse only, with a fee and a review threshold.",
  },
  {
    name: "Relock",
    body: "Relocks after expiration priced at worst case, current market or original plus a fee, by days since expiration, with a relock limit.",
  },
  {
    name: "Extensions",
    body: "Extension lengths, cost per day, free days, limits and grace periods. New expirations follow your weekend and holiday rules.",
  },
  {
    name: "Program change",
    body: "Which product moves are allowed, priced at worst case, current market or the original sheet, with a fee and an approver level.",
  },
  {
    name: "Float downs",
    body: "Automatic on each new sheet or on request, with a minimum improvement, the borrower's share of it, a fee and a limit per loan.",
  },
  {
    name: "Overnight",
    body: "What happens to a lock request after the desk closes: priced and held for the morning, sent to review, or not offered.",
  },
  {
    name: "Price exceptions",
    body: "Approval bands in bp and dollars for each level of your organization and the desk, with escalation and counter-offers.",
  },
  {
    name: "Desk operations",
    body: "Desk hours and time zone, opening on rate sheet publication, holiday calendars and an open or close override.",
  },
];

const channels = ["Retail", "Wholesale", "Non-delegated correspondent"];

export default function LockPolicyPage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__copy">
          <span className="hero__eyebrow">Lock policy</span>
          <h1>Write your lock rules once. Stop giving away basis points.</h1>
          <p className="hero__lead">
            Relocks, extensions, float downs and program changes are where margin quietly leaks. Set a company default
            for each one, add versions for the channels and products that need something different, and Ratesboard
            prices every lock event by your rules, every time.
          </p>
          <div className="hero__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/lock-desk" className="hero__link">
              See the lock desk <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="container">
          <ProductShot
            shot={SHOTS.lockPolicyOvernight}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="product-shot--hero product-shot--plain"
          />
        </div>
      </section>

      <section className="section home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">What you can set</p>
            <h2>Ten parts of lock policy, one place</h2>
            <p className="section__intro">
              Each part has a company default and as many scoped versions as you need, each with conditions and a
              priority.
            </p>
          </div>
          <div className="value-grid value-grid--2">
            {areas.map((area) => (
              <article key={area.name} className="value-card">
                <h3>{area.name}</h3>
                <p>{area.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container split">
          <div className="split__copy">
            <p className="section__eyebrow">Scoped versions</p>
            <h2>A default for the company, exceptions where you need them</h2>
            <p className="section__intro">
              Retail, Wholesale and Non-delegated correspondent each get their own settings. Below that, scope a version
              to any segment: a product group, an investor, a state or a set of loan officers. When two versions match,
              priority decides.
            </p>
            <ul className="check-list check-list--light">
              <li>Changes go into a draft and go live when you publish</li>
              <li>Every change is logged with who made it</li>
              <li>Caps count per loan officer, organization or channel</li>
            </ul>
          </div>
          <div className="demo-panel" role="figure" aria-label="Sample float down policy with a company default and a scoped version">
            <div className="demo-panel__cap">
              <span>Float downs</span>
              <span className="illus">Illustrative</span>
            </div>
            <div className="policy-versions">
              <div className="policy-version">
                <div className="policy-version__head">
                  <strong>Company default</strong>
                  <span className="pill">All channels</span>
                </div>
                <dl>
                  <dt>Automatic</dt>
                  <dd>On each new sheet</dd>
                  <dt>Improves by at least</dt>
                  <dd className="num">25 bp</dd>
                  <dt>Borrower&apos;s share</dt>
                  <dd className="num">50%</dd>
                  <dt>Limit per loan</dt>
                  <dd className="num">1</dd>
                </dl>
              </div>
              <div className="policy-version">
                <div className="policy-version__head">
                  <strong>Jumbo, Wholesale</strong>
                  <span className="pill">Priority 1</span>
                </div>
                <dl>
                  <dt>Automatic</dt>
                  <dd>Off</dd>
                  <dt>On request</dt>
                  <dd>Desk review</dd>
                  <dt>Fee</dt>
                  <dd className="num">0.125 pts</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">By channel</p>
            <h2>Each channel runs on its own rules</h2>
          </div>
          <div className="pill-row pill-row--center">
            {channels.map((channel) => (
              <span key={channel} className="pill">
                {channel}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted home-sec">
        <div className="container">
          <div className="home-sec__intro">
            <p className="section__eyebrow">Lock policy and the hedge</p>
            <h2>Every lock policy event has a hedge cost</h2>
            <p className="section__intro">
              A relock, an extension, a float down or a program change moves the hedge and pull-through. When the
              policy prices each event at its real cost, the margin stays with the lender instead of leaking out
              one free extension at a time. Read{" "}
              <Link href="/pull-through">pull-through and fallout</Link> and{" "}
              <Link href="/margin-leakage">margin leakage</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container cta-band">
          <h2>Bring your lock policy. We will load it.</h2>
          <p>Send us your current lock policy and we will show it running in Ratesboard, version by version.</p>
          <div className="cta-band__actions">
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>
            <Link href="/lock-desk" className="btn btn--ghost-light">
              See the lock desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
