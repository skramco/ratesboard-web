import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PricingCalculator } from "@/components/PricingCalculator";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Ratesboard platform pricing starts at 0.5 bp of locked volume. Starter is free for 30 days.",
  path: "/pricing",
});

const included = [
  "Unlimited investors",
  "Unlimited products",
  "Unlimited users",
  "Unlimited environments",
];

const questions = [
  {
    q: "Why charge on locked volume?",
    a: "Locking a loan is where our cost starts. To lock it and run every post-lock step, we store the full history of prices, LLPAs and eligibility behind it, and keeping that history accurate is our job. So we do not charge for users, for pricing scenarios in Ratesboard (only direct API access is an add-on), or for test and staging environments. Your success in capturing the lock is our success: when volumes are up, we both win, and when volumes are down, your bill goes down too.",
  },
  {
    q: "What counts as locked volume?",
    a: "Locked volume is the dollar amount of loans locked in the month you are estimating. The calculator uses the figure you enter. What counts for billing is set in your agreement.",
  },
  {
    q: "When is a loan billed?",
    a: "You are only billed once per loan, on the initial lock. Re-locks, extensions or modifications are not billed again.",
  },
  {
    q: "How does the 30-day Starter work?",
    a: "Starter is free for 30 days and includes 1 investor and 5 products. It is not billed. To continue after that, contact us about the platform plan.",
  },
  {
    q: "Can I add API access or LOS Integrations later?",
    a: "Yes. Either add-on can be added to the platform plan. Each one adds 0.25 bp. With the base rate and both add-ons, the total is 1 bp.",
  },
  {
    q: "Is pricing capped?",
    a: "Pricing is capped at $50,000 per month.",
  },
  {
    q: "Who do I contact?",
    a: "Send a note through the contact page and the team will follow up.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero__eyebrow">Pricing</span>
          <h1>Simple pricing that scales with locked volume</h1>
          <p className="hero__lead">
            The platform plan is 1/2 of 1 basis point (0.5 bp) on locked volume. API access and LOS
            Integrations each add 1/4 of 1 basis point (0.25 bp). Starter is free for 30 days.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Plans</p>
          <h2>Starter and platform</h2>
          <p className="section__intro">
            Starter is a free 30-day plan with 1 investor and 5 products. Platform pricing follows
            the volume you lock, and investors, products, users, and environments are unlimited.
          </p>
          <div className="plan-grid">
            <article className="feature-card plan-card">
              <div>
                <h3 className="plan-card__name">Starter</h3>
                <p className="plan-card__price">$0</p>
                <p className="plan-card__caption">Free for 30 days</p>
              </div>
              <ul className="plan-features">
                <li>1 investor</li>
                <li>5 products</li>
                <li>30 days</li>
              </ul>
              <Link href="/contact" className="btn btn--secondary">
                Start free
              </Link>
            </article>

            <article className="feature-card plan-card plan-card--featured">
              <div>
                <h3 className="plan-card__name">Platform</h3>
                <p className="plan-card__price">
                  <span className="plan-card__from">From</span>
                  0.5 bp
                  <span className="plan-card__unit">of locked volume</span>
                </p>
                <p className="plan-card__caption">Before add-ons.</p>
              </div>
              <ul className="plan-features">
                <li>Unlimited investors</li>
                <li>Unlimited products</li>
                <li>Unlimited users</li>
                <li>Unlimited environments</li>
              </ul>
              <ul className="addon-list">
                <li>
                  <div>
                    <h3>API access</h3>
                    <p>Unlimited calls</p>
                  </div>
                  <span className="addon-list__rate">+0.25 bp</span>
                </li>
                <li>
                  <div>
                    <h3>LOS Integrations</h3>
                    <p>Added to the platform plan</p>
                  </div>
                  <span className="addon-list__rate">+0.25 bp</span>
                </li>
              </ul>
              <p className="plan-card__note">With both add-ons, the rate is 1 bp of locked volume.</p>
              <p className="plan-card__note">Pricing is capped at $50,000 per month.</p>
              <p className="plan-card__note">
                You are only billed once per loan, on the initial lock. Re-locks, extensions or
                modifications are not billed again.
              </p>
              <Link href="/contact" className="btn btn--primary">
                Talk to us
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Why locked volume</p>
          <h2>Your success in capturing the lock is our success</h2>
          <p className="section__intro">
            Our real cost starts at the lock. To lock a loan and run every post-lock step, Ratesboard
            stores the full history of prices, LLPAs and eligibility behind it. We keep that history
            accurate, so you can focus on closing the loan.
          </p>
          <ul className="check-list check-list--light pricing-why">
            <li>No charge per user</li>
            <li>No charge for pricing scenarios in Ratesboard. Only direct API access is an add-on.</li>
            <li>No charge for test or staging environments</li>
            <li>A published price, billed once per loan on the initial lock</li>
          </ul>
          <p className="section__intro">
            When volumes are up, we both win. When volumes are down, your bill goes down too.{" "}
            <Link href="/pricing-engine-cost">How pricing engines are priced</Link>.
          </p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <p className="section__eyebrow">Calculator</p>
          <h2>Estimate a monthly cost</h2>
          <p className="section__intro">
            Enter monthly locked volume and choose add-ons. At $100 million with no add-ons, the
            estimate is $5,000 a month. With both add-ons, it is $10,000 a month.
          </p>
          <PricingCalculator />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Platform</p>
          <h2>What&apos;s included</h2>
          <p className="section__intro">
            These stay unlimited on the platform plan, with or without add-ons. API calls are
            unlimited on the API access add-on.
          </p>
          <ul className="included-list">
            {included.map((item) => (
              <li key={item} className="feature-card">
                {item}
              </li>
            ))}
          </ul>

          <h2 className="pricing-faq-heading">Questions</h2>
          <div className="faq-list">
            {questions.map((item) => (
              <article key={item.q} className="feature-card">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container cta-band">
          <h2>Talk with us about pricing</h2>
          <p>
            Tell us about your lock volume and whether you need API access or LOS Integrations.
          </p>
          <div className="cta-band__actions">
            <Link href="/contact" className="btn btn--primary">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
