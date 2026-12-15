import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { HedgeProviderBand } from "@/components/HedgeProviderBand";
import { ProductShot } from "@/components/ProductShot";
import { CONTACT_EMAIL } from "@/lib/constants";
import { SHOTS } from "@/lib/product-shots";

export const metadata: Metadata = pageMetadata({
  title: "Mortgage product and pricing engine (PPE)",
  description:
    "Ratesboard is a mortgage product and pricing engine (PPE): rate sheet ingestion, pricing rules, eligibility, channels, lock desk workflows, APIs and audit.",
  path: "/platform",
});

const pillars = [
  {
    title: "Ingest & version rate sheets",
    body: "Load investor and proprietary sheets, attach effective windows, and roll forward with clear version history. Retire outdated sheets without orphan quotes.",
  },
  {
    title: "Price with rules, not spreadsheets",
    body: "Model LLPAs, caps, state overlays, and product eligibility in one rules layer. Changes publish atomically to all connected channels.",
  },
  {
    title: "Operate retail and wholesale",
    body: "Configure retail, wholesale, and broker paths with comp plans and overlays while sharing the same underlying price stack.",
  },
  {
    title: "Run the lock desk",
    body: "Queue lock requests, apply desk policies, and confirm locks with an auditable record for secondary and capital markets.",
  },
  {
    title: "Protect sensitive economics",
    body: "Margin and profitability analytics stay in desk and capital markets roles. They never show in loan officer or broker views.",
  },
  {
    title: "Connect via APIs",
    body: "Expose pricing and lock operations to your LOS, broker portal, or custom apps with a consistent contract.",
  },
];

const workflow = [
  {
    title: "Publish sheet",
    body: "Capital markets loads or approves a new sheet version with an effective timestamp.",
  },
  {
    title: "Quote in channel",
    body: "Retail, wholesale, or API consumers price loans against the active ruleset.",
  },
  {
    title: "Request lock",
    body: "Originators submit lock requests; desk sees economics required for a decision.",
  },
  {
    title: "Confirm & audit",
    body: "Confirmed locks and adjustments are stored for reporting and downstream systems.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>Mortgage product and pricing engine</h1>
          <p>
            Ratesboard is a mortgage product and pricing engine (PPE) built for operational reality: multiple channels,
            changing sheets, desk approvals, and strict separation between customer-facing rates and
            internal margin. New to the category? Read{" "}
            <Link href="/mortgage-pricing-engine">what a mortgage pricing engine is</Link>.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container platform-split">
          <div>
            <p className="section__eyebrow">Pricing core</p>
            <h2>One engine, every channel</h2>
            <p className="section__intro">
              The same calculation path powers your retail LO tools, broker portal and lock desk,
              so what you quoted and what you locked stay aligned.
            </p>
            <div className="feature-grid">
              {pillars.slice(0, 3).map((item) => (
                <article key={item.title} className="feature-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
          <ProductShot shot={SHOTS.rateLadder} />
        </div>
      </section>

      <section className="section section--muted">
        <div className="container platform-split">
          <ProductShot shot={SHOTS.lockDeskQueue} />
          <div>
            <p className="section__eyebrow">Lock & governance</p>
            <h2>Desk workflows with clear boundaries</h2>
            <p className="section__intro">
              Lock desks need more than a rate. They need policy, margin context and a trail.
              Ratesboard keeps those tools in the right hands.
            </p>
            <div className="feature-grid">
              {pillars.slice(3).map((item) => (
                <article key={item.title} className="feature-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HedgeProviderBand variant="navy" />

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">How it fits together</p>
          <h2>From sheet publish to confirmed lock</h2>
          <div className="workflow-steps" style={{ marginTop: "2rem", maxWidth: "40rem" }}>
            {workflow.map((step, index) => (
              <div key={step.title} className="workflow-step">
                <span className="workflow-step__num">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "2.5rem" }}>
            <Link href="/contact" className="btn btn--primary">
              Request a demo
            </Link>{" "}
            <Link href="/lock-desk" className="btn btn--secondary" style={{ marginLeft: "0.5rem" }}>
              See the lock desk
            </Link>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn--secondary" style={{ marginLeft: "0.5rem" }}>
              Talk to us
            </a>
          </p>
        </div>
      </section>
    </>
  );
}