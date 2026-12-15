import Link from "next/link";

/** Capital markets features live today. Keep in step with the lock desk page. */
const TODAY = [
  "Margin against target on every lock",
  "Concessions and absorbed LLPAs counted as cost",
  "Review triggers for market moves and investor pricing holds",
  "Investor base price, hedge cost and expected pickups on the sell side",
  "Lock policy by channel",
];

/** Short labels for items in lib/hedge-roadmap.ts. All are coming soon, not live. */
const SOON = [
  "Price off mandatory and TBA execution",
  "Auto-lock loans into the hedge position",
  "Real-time lock and fallout feed to your hedge provider",
  "Buy-up and buy-down choice per loan",
  "Spec pay-ups and pool allocation in the price",
  "Coverage alerts and rate shock on the pipeline",
];

type HedgeProviderBandProps = {
  /** "embedded" renders without its own section, for use inside another section. */
  variant?: "navy" | "muted" | "plain" | "embedded";
};

/** Independent PPE positioning: works with any hedge provider, never replaces one. */
export function HedgeProviderBand({ variant = "muted" }: HedgeProviderBandProps) {
  const body = (
    <div className="hedge-band">
      <div className="hedge-band__intro">
        <p className="section__eyebrow">Best efforts and mandatory</p>
        <h2>An independent pricing engine that works with your hedge provider.</h2>
        <p className="section__intro">
          Ratesboard does not hedge or trade, and it is not trying to replace your hedge advisor. Your
          advisor keeps the position and the trades. Ratesboard keeps the price, the lock and the data
          clean, so nothing leaks between them and your desk is not switching between two systems.
        </p>
      </div>
      <div className="hedge-band__cols">
        <div>
          <h3>Today</h3>
          <ul className="check-list">
            {TODAY.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>
            Building with hedge providers <span className="soon-pill">Coming soon</span>
          </h3>
          <ul className="check-list">
            {SOON.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="hedge-band__links">
        <Link href="/mortgage-pipeline-hedging">Hedging 101</Link>
        <Link href="/best-efforts-to-mandatory">Best efforts to mandatory</Link>
        <Link href="/margin-leakage">Margin leakage</Link>
        <Link href="/contact">Hedge providers: build it with us</Link>
      </p>
    </div>
  );

  if (variant === "embedded") return body;
  const cls =
    variant === "navy" ? "section section--navy" : variant === "muted" ? "section section--muted" : "section";
  return (
    <section className={cls}>
      <div className="container">{body}</div>
    </section>
  );
}
