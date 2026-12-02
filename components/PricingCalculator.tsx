"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  SLIDER_MAX_VOLUME,
  SLIDER_POSITION_MAX,
  MONTHLY_PRICE_CAP,
  formatBasisPoints,
  formatUsd,
  groupDigits,
  parseVolumeDigits,
  pricingQuote,
  sliderPositionToVolume,
  volumeToSliderPosition,
} from "@/lib/pricing";

const DEFAULT_VOLUME = 100_000_000;

function cursorAfterDigits(formatted: string, digitCount: number): number {
  if (digitCount <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < formatted.length; i += 1) {
    if (/\d/.test(formatted[i] ?? "")) seen += 1;
    if (seen >= digitCount) return i + 1;
  }
  return formatted.length;
}

export function PricingCalculator() {
  const reactId = useId();
  const labelId = `${reactId}-volume-label`;
  const inputId = `${reactId}-volume`;
  const hintId = `${reactId}-hint`;
  const capId = `${reactId}-cap`;
  const resultId = `${reactId}-result`;
  const inputRef = useRef<HTMLInputElement>(null);
  const digitsBeforeCursor = useRef<number | null>(null);

  const [digits, setDigits] = useState(String(DEFAULT_VOLUME));
  const [sliderPos, setSliderPos] = useState(() => volumeToSliderPosition(DEFAULT_VOLUME));
  const [capped, setCapped] = useState(false);
  const [api, setApi] = useState(false);
  const [los, setLos] = useState(false);

  const volume = digits === "" ? 0 : Number(digits);
  const quote = pricingQuote(volume, api, los);
  const describedBy = capped ? `${hintId} ${capId}` : hintId;
  const sliderValueText =
    volume > 0
      ? `${formatUsd(volume)} monthly locked volume`
      : digits === ""
        ? "No amount entered, treated as $0"
        : "$0 monthly locked volume";

  useEffect(() => {
    const input = inputRef.current;
    const pending = digitsBeforeCursor.current;
    if (!input || pending === null || document.activeElement !== input) return;
    const pos = cursorAfterDigits(groupDigits(digits), pending);
    input.setSelectionRange(pos, pos);
    digitsBeforeCursor.current = null;
  }, [digits]);

  function applyDigits(nextDigits: string, wasClamped: boolean) {
    setDigits(nextDigits);
    setCapped(wasClamped);
    const nextVolume = nextDigits === "" ? 0 : Number(nextDigits);
    setSliderPos(volumeToSliderPosition(nextVolume));
  }

  function onTyped(raw: string, selectionStart: number | null) {
    const parsed = parseVolumeDigits(raw);
    const cursorSource = raw.slice(0, selectionStart ?? raw.length);
    digitsBeforeCursor.current = cursorSource.replace(/\D/g, "").length;
    applyDigits(parsed.digits, parsed.clamped);
  }

  function onSlider(position: number) {
    const next = sliderPositionToVolume(position);
    setSliderPos(position);
    setDigits(String(next));
    setCapped(false);
    digitsBeforeCursor.current = null;
  }

  return (
    <div className="pricing-calculator">
      <div className="pricing-calculator__controls">
        <div className="form-field">
          <label id={labelId} className="form-label" htmlFor={inputId}>
            Monthly locked volume
          </label>
          <div className="pricing-volume">
            <span className="pricing-volume__prefix" aria-hidden="true">
              $
            </span>
            <input
              ref={inputRef}
              id={inputId}
              className="form-input"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              placeholder="0"
              value={groupDigits(digits)}
              aria-describedby={describedBy}
              onChange={(event) => onTyped(event.target.value, event.target.selectionStart)}
            />
          </div>
          <input
            type="range"
            className="pricing-slider"
            min={0}
            max={SLIDER_POSITION_MAX}
            step={1}
            value={sliderPos}
            aria-labelledby={labelId}
            aria-describedby={hintId}
            aria-valuetext={sliderValueText}
            onChange={(event) => onSlider(Number(event.target.value))}
          />
          <div className="pricing-slider__scale" aria-hidden="true">
            <span>$10M</span>
            <span>$5B</span>
          </div>
          <p id={hintId} className="pricing-hint">
            Type a dollar amount, or use the slider from $10 million to $5 billion. Blank and 0
            estimate as $0.
          </p>
          {capped ? (
            <p id={capId} className="form-error" role="status">
              Capped at {formatUsd(SLIDER_MAX_VOLUME)}.
            </p>
          ) : null}
        </div>

        <fieldset className="form-fieldset pricing-addons">
          <legend className="form-label">Add-ons</legend>
          <div className="form-checkboxes">
            <label className="form-checkbox">
              <input
                type="checkbox"
                checked={api}
                onChange={(event) => setApi(event.target.checked)}
              />
              <span>API access, +0.25 bp, unlimited calls</span>
            </label>
            <label className="form-checkbox">
              <input
                type="checkbox"
                checked={los}
                onChange={(event) => setLos(event.target.checked)}
              />
              <span>LOS Integrations, +0.25 bp</span>
            </label>
          </div>
        </fieldset>
      </div>

      <div className="pricing-calculator__result" aria-labelledby={resultId}>
        <div>
          <h3 id={resultId} className="pricing-result__label">
            Estimated monthly cost
          </h3>
          <p className="pricing-result__monthly" aria-live="polite">
            {formatUsd(quote.monthly)}
          </p>
          {quote.capped ? (
            <p className="pricing-result__cap" role="status">
              Capped at {formatUsd(MONTHLY_PRICE_CAP)}/month
            </p>
          ) : null}
          <p className="pricing-result__basis">
            {digits === ""
              ? "Enter a monthly locked volume."
              : `Based on ${formatUsd(quote.volume)} locked in a month.`}
          </p>
        </div>

        <dl className="pricing-result__meta">
          <div>
            <dt>Estimated annual cost</dt>
            <dd>{formatUsd(quote.annual)}</dd>
          </div>
          <div>
            <dt>Effective rate</dt>
            <dd>{formatBasisPoints(quote.effectiveBp)}</dd>
          </div>
        </dl>

        <table className="pricing-breakdown">
          <caption className="pricing-sr">Monthly cost breakdown</caption>
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Rate</th>
              <th scope="col">Monthly</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Base</th>
              <td>0.5 bp</td>
              <td>{formatUsd(quote.base)}</td>
            </tr>
            <tr>
              <th scope="row">API access</th>
              <td>{api ? "0.25 bp" : "Off"}</td>
              <td>{formatUsd(quote.api)}</td>
            </tr>
            <tr>
              <th scope="row">LOS Integrations</th>
              <td>{los ? "0.25 bp" : "Off"}</td>
              <td>{formatUsd(quote.los)}</td>
            </tr>
          </tbody>
        </table>

        <p className="pricing-result__note">
          Estimate based on locked volume; actual billing follows your agreement.
        </p>
      </div>
    </div>
  );
}
