"use client";

import { useState } from "react";

/** A product the loan just misses, the one change that fixes it, and the price after. Sample numbers only. */
export function NearMissDemo() {
  const [applied, setApplied] = useState(false);

  return (
    <div className={applied ? "near-miss is-ok" : "near-miss"}>
      <div className="near-miss__top">
        <strong>Jumbo 30 Fixed · Investor B</strong>
        <span className="near-miss__status" aria-live="polite">
          {applied ? "Eligible" : "Not eligible"}
        </span>
      </div>
      <div className="near-miss__body">
        {applied ? (
          <p className="near-miss__why">
            Loan amount <span className="num">$624,000</span> on a <span className="num">$780,000</span>{" "}
            value is <span className="num">80.0%</span> LTV. Eligible.
          </p>
        ) : (
          <p className="near-miss__why">
            Max LTV is 80%. This loan is at <span className="num">82.4%</span> ($643,000 on a $780,000
            value).
          </p>
        )}
        <div className="near-miss__fix">
          <span className="near-miss__label">One change away</span>
          <p>
            Lower the loan amount by <span className="num">$19,000</span> to{" "}
            <span className="num">$624,000</span> (80% LTV).
          </p>
          <div className="near-miss__result">
            <div>
              <strong className="num">6.250%</strong>Rate
            </div>
            <div>
              <strong className="num">99.875</strong>Price
            </div>
            <div>
              <strong className="num">$3,842</strong>P&amp;I
            </div>
          </div>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => setApplied((on) => !on)}>
            {applied ? "Undo" : "Apply this change"}
          </button>
        </div>
        <p className="near-miss__alt">
          <span className="illus">Illustrative</span> Also close: Investor C Jumbo needs FICO 740 (borrower
          is 720).
        </p>
      </div>
    </div>
  );
}
