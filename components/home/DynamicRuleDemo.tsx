"use client";

import { useState } from "react";

const PURPOSES = ["Purchase", "Cash-out"] as const;
type Purpose = (typeof PURPOSES)[number];

const FIELDS = ["DTI", "Units", "County", "Escrow waiver", "Builder program", "Your custom field"];

/** A pricing rule on loan fields. Switching the purpose applies or drops it. Sample numbers only. */
export function DynamicRuleDemo() {
  const [purpose, setPurpose] = useState<Purpose>("Purchase");
  const applies = purpose === "Cash-out";

  return (
    <div className="demo-panel">
      <div className="demo-panel__cap">
        <span>Try it: change the loan purpose</span>
        <span className="illus">Illustrative</span>
      </div>
      <p className="rule">
        <span className="rule__kw">WHEN</span> loan.purpose = Cash-out
        <br />
        <span className="rule__kw">AND</span> property.county = Travis
        <br />
        <span className="rule__kw">ADJUST</span> {"−"}12.5 bp
      </p>
      <div className="dyn__field">
        <span id="dyn-purpose">Loan purpose</span>
        <div className="seg-toggle" role="group" aria-labelledby="dyn-purpose">
          {PURPOSES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={purpose === option}
              onClick={() => setPurpose(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <dl className="dyn__out" aria-live="polite">
        <dt>Travis County cash-out rule</dt>
        <dd className={applies ? "num is-neg" : "num"}>{applies ? "−12.5 bp" : "not applied"}</dd>
        <dt>
          <strong>Final price</strong>
        </dt>
        <dd className="num">
          <strong>{applies ? "100.075" : "100.200"}</strong>
        </dd>
      </dl>
      <ul className="dyn__fields" aria-label="Examples of fields a rule can use">
        {FIELDS.map((field) => (
          <li key={field}>{field}</li>
        ))}
      </ul>
    </div>
  );
}
