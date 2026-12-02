/**
 * Locked-volume pricing.
 *
 * uncapped = volume * (0.5 + 0.25 * api + 0.25 * los) / 10000
 * monthly = min(uncapped, 50000)
 * annual = 12 * monthly
 * effective bp = monthly / volume * 10000
 *
 * api and los are 1 when that add-on is on and 0 when it is off.
 * 0.5 bp of $100,000,000 is $5,000. Both add-ons make it 1 bp, or $10,000.
 * The total monthly bill, base plus both add-ons, is capped at $50,000.
 */

export const BASE_BP = 0.5;
export const ADDON_BP = 0.25;
export const BP_DENOMINATOR = 10_000;
/** Cap on the total monthly bill (base + API + LOS). */
export const MONTHLY_PRICE_CAP = 50_000;

/** Slider domain. Typed amounts may be lower (including 0) and are capped here. */
export const SLIDER_MIN_VOLUME = 10_000_000;
export const SLIDER_MAX_VOLUME = 5_000_000_000;
export const SLIDER_POSITION_MAX = 1_000;

const LOG_MIN = Math.log(SLIDER_MIN_VOLUME);
const LOG_MAX = Math.log(SLIDER_MAX_VOLUME);

export type PricingQuote = {
  volume: number;
  effectiveBp: number;
  monthly: number;
  annual: number;
  base: number;
  api: number;
  los: number;
  /** True when the uncapped total is at or above the monthly cap. */
  capped: boolean;
};

function nominalBp(api: boolean, los: boolean): number {
  return BASE_BP + (api ? ADDON_BP : 0) + (los ? ADDON_BP : 0);
}

function uncappedMonthly(volume: number, api: boolean, los: boolean): number {
  if (!Number.isFinite(volume) || volume <= 0) return 0;
  return (volume * nominalBp(api, los)) / BP_DENOMINATOR;
}

export function estimateMonthlyCost(volume: number, api: boolean, los: boolean): number {
  return Math.min(uncappedMonthly(volume, api, los), MONTHLY_PRICE_CAP);
}

export function pricingQuote(volume: number, api: boolean, los: boolean): PricingQuote {
  const safe = Number.isFinite(volume) && volume > 0 ? volume : 0;
  const statedBp = nominalBp(api, los);
  const baseRaw = (safe * BASE_BP) / BP_DENOMINATOR;
  const apiRaw = api ? (safe * ADDON_BP) / BP_DENOMINATOR : 0;
  const losRaw = los ? (safe * ADDON_BP) / BP_DENOMINATOR : 0;
  const uncapped = uncappedMonthly(safe, api, los);
  const monthly = Math.min(uncapped, MONTHLY_PRICE_CAP);
  const capped = safe > 0 && uncapped >= MONTHLY_PRICE_CAP;
  const parts = baseRaw + apiRaw + losRaw;
  const scale = capped && parts > 0 ? monthly / parts : 1;
  return {
    volume: safe,
    effectiveBp: safe > 0 ? (monthly / safe) * BP_DENOMINATOR : statedBp,
    monthly,
    annual: monthly * 12,
    base: baseRaw * scale,
    api: apiRaw * scale,
    los: losRaw * scale,
    capped,
  };
}

/** USD with cents below $1,000, and no cents at or above $1,000. Exact zero is `$0`. */
export function formatUsd(amount: number): string {
  if (!Number.isFinite(amount) || amount === 0) return "$0";
  const centsRounded = Math.round(amount * 100) / 100;
  const noCents = Math.abs(centsRounded) >= 1000;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: noCents ? 0 : 2,
    maximumFractionDigits: noCents ? 0 : 2,
  }).format(noCents ? Math.round(centsRounded) : centsRounded);
}

export function formatBasisPoints(bp: number): string {
  const rounded = Math.round(bp * 100) / 100;
  const text = Number.isInteger(rounded) ? rounded.toFixed(0) : String(rounded);
  return `${text} bp`;
}

export function groupDigits(digits: string): string {
  if (!digits) return "";
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Keep digits only (the whole-dollar part), strip leading zeros, and clamp to the slider max.
 * An empty result means blank. `"0"` is a typed zero.
 */
export function parseVolumeDigits(raw: string): { digits: string; clamped: boolean } {
  const whole = raw.split(".")[0] ?? "";
  const digits = whole.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
  if (!digits) return { digits: "", clamped: false };
  const maxDigits = String(SLIDER_MAX_VOLUME);
  const exceeds =
    digits.length > maxDigits.length ||
    (digits.length === maxDigits.length && digits > maxDigits);
  if (exceeds) return { digits: maxDigits, clamped: true };
  return { digits, clamped: false };
}

function stepForVolume(volume: number): number {
  if (volume >= 1_000_000_000) return 50_000_000;
  if (volume >= 250_000_000) return 10_000_000;
  if (volume >= 50_000_000) return 5_000_000;
  return 1_000_000;
}

export function volumeToSliderPosition(volume: number): number {
  if (!Number.isFinite(volume) || volume <= SLIDER_MIN_VOLUME) return 0;
  if (volume >= SLIDER_MAX_VOLUME) return SLIDER_POSITION_MAX;
  const t = (Math.log(volume) - LOG_MIN) / (LOG_MAX - LOG_MIN);
  return Math.round(Math.min(1, Math.max(0, t)) * SLIDER_POSITION_MAX);
}

export function sliderPositionToVolume(position: number): number {
  if (!Number.isFinite(position) || position <= 0) return SLIDER_MIN_VOLUME;
  if (position >= SLIDER_POSITION_MAX) return SLIDER_MAX_VOLUME;
  const t = position / SLIDER_POSITION_MAX;
  const raw = Math.exp(LOG_MIN + t * (LOG_MAX - LOG_MIN));
  const step = stepForVolume(raw);
  const rounded = Math.round(raw / step) * step;
  return Math.min(SLIDER_MAX_VOLUME, Math.max(SLIDER_MIN_VOLUME, rounded));
}
