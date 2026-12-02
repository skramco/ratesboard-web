"use client";

import { useId, useState } from "react";
import {
  MONTHLY_PRICE_CAP,
  SLIDER_POSITION_MAX,
  formatBasisPoints,
  formatUsd,
  pricingQuote,
  sliderPositionToVolume,
  volumeToSliderPosition,
} from "@/lib/pricing";

const DEFAULT_VOLUME = 200_000_000;

/** A small version of the /pricing calculator, with the same math. */
export function HomePriceCalc() {
  const id = useId();
  const [position, setPosition] = useState(volumeToSliderPosition(DEFAULT_VOLUME));
  const [api, setApi] = useState(false);
  const [los, setLos] = useState(false);
  const volume = sliderPositionToVolume(position);
  const quote = pricingQuote(volume, api, los);
  const statedBp = 0.5 + (api ? 0.25 : 0) + (los ? 0.25 : 0);

  return (
    <div className="home-calc">
      <div>
        <label htmlFor={`${id}-vol`}>Monthly locked volume</label>
        <output htmlFor={`${id}-vol`} className="home-calc__vol num">
          {formatUsd(volume)}
        </output>
        <input
          id={`${id}-vol`}
          type="range"
          min={0}
          max={SLIDER_POSITION_MAX}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
        <div className="home-calc__opts">
          <label>
            <input type="checkbox" checked={api} onChange={(event) => setApi(event.target.checked)} /> API
            access
          </label>
          <label>
            <input type="checkbox" checked={los} onChange={(event) => setLos(event.target.checked)} /> LOS
            integrations
          </label>
        </div>
      </div>
      <div className="home-calc__out" aria-live="polite">
        <strong className="num">{formatUsd(quote.monthly)}</strong>
        <p>
          {quote.capped
            ? `a month, at the ${formatUsd(MONTHLY_PRICE_CAP)} cap`
            : `a month at ${formatBasisPoints(statedBp)}`}
        </p>
        <span className="illus">Illustrative volume</span>
      </div>
    </div>
  );
}
