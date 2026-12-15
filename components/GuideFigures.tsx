import type { ReactNode } from "react";
import { ProductShot } from "@/components/ProductShot";
import { SHOTS } from "@/lib/product-shots";

/** A real app screenshot inside a guide, with a caption. */
export function GuideShot({
  shot,
  children,
}: {
  shot: keyof typeof SHOTS;
  /** Caption. */
  children: ReactNode;
}) {
  const tall = SHOTS[shot].height > SHOTS[shot].width;
  return (
    <figure
      className={tall ? "guide-figure guide-figure--tall" : "guide-figure guide-figure--wide"}
    >
      <ProductShot
        shot={SHOTS[shot]}
        sizes={tall ? "(min-width: 640px) 400px, 100vw" : "(min-width: 1024px) 928px, 100vw"}
      />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

function Diagram({
  label,
  caption,
  viewBox,
  children,
}: {
  label: string;
  caption: ReactNode;
  viewBox: string;
  children: ReactNode;
}) {
  return (
    <figure className="guide-figure">
      <div className="guide-diagram">
        <svg viewBox={viewBox} role="img" aria-label={label}>
          {children}
        </svg>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const NAVY = "#031e48";
const BLUE = "#1468f9";
const GREEN = "#10b981";
const AMBER = "#f59e0b";
const RED = "#ef4444";
const SLATE = "#64748b";

/** Waterfall from base price to final price (illustrative numbers). */
export function PriceStackDiagram() {
  // Price points, 100 = par. Scale: 1 point = 110px, baseline 99.6 at y=250.
  const y = (p: number) => 250 - (p - 99.6) * 110;
  const steps = [
    { label: "Base price", from: 99.6, to: 101.45, color: BLUE, value: "101.450" },
    { label: "FICO / LTV", from: 101.45, to: 101.075, color: RED, value: "-0.375" },
    { label: "Loan amount", from: 101.075, to: 101.2, color: GREEN, value: "+0.125" },
    { label: "Retail margin", from: 101.2, to: 100.2, color: AMBER, value: "-1.000" },
    { label: "Final price", from: 99.6, to: 100.2, color: NAVY, value: "100.200" },
  ];
  return (
    <Diagram
      label="Waterfall from a base price of 101.450 through FICO and LTV (-0.375), loan amount (+0.125) and retail margin (-1.000) adjustments to a final price of 100.200."
      caption={
        <>
          <strong>How a price is built.</strong> The investor&apos;s base price, then each
          adjustment, then the lender&apos;s margin. The same sample loan as the Ratesboard
          screenshot.
        </>
      }
      viewBox="0 0 720 300"
    >
      <line x1="40" x2="700" y1={y(100)} y2={y(100)} stroke={SLATE} strokeDasharray="4 4" />
      <text x="375" y={y(100) + 18} fontSize="12" textAnchor="middle" fill={SLATE}>
        Par (100)
      </text>
      {steps.map((s, i) => {
        const x = 70 + i * 130;
        const top = Math.min(y(s.from), y(s.to));
        const h = Math.abs(y(s.from) - y(s.to));
        return (
          <g key={s.label}>
            <rect x={x} y={top} width="90" height={Math.max(h, 3)} rx="6" fill={s.color} />
            <text
              x={x + 45}
              y={top - 8}
              fontSize="14"
              fontWeight="700"
              textAnchor="middle"
              fill={NAVY}
              className="mono"
            >
              {s.value}
            </text>
            <text x={x + 45} y="285" fontSize="13" textAnchor="middle" fill={NAVY}>
              {s.label}
            </text>
            {i < steps.length - 2 && (
              <line
                x1={x + 90}
                x2={x + 130}
                y1={y(s.to)}
                y2={y(s.to)}
                stroke={SLATE}
                strokeDasharray="3 3"
              />
            )}
          </g>
        );
      })}
    </Diagram>
  );
}

function Box({
  x,
  y,
  w,
  h,
  fill,
  title,
  lines,
  dark = false,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  title: string;
  lines: string[];
  dark?: boolean;
  dashed?: boolean;
}) {
  const ink = dark ? "#ffffff" : NAVY;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="12"
        fill={fill}
        stroke={dashed ? SLATE : "none"}
        strokeDasharray={dashed ? "6 5" : undefined}
      />
      <text x={x + w / 2} y={y + 28} fontSize="15" fontWeight="700" textAnchor="middle" fill={ink}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text
          key={l}
          x={x + w / 2}
          y={y + 52 + i * 19}
          fontSize="12.5"
          textAnchor="middle"
          fill={dark ? "#cbd5e1" : SLATE}
        >
          {l}
        </text>
      ))}
    </g>
  );
}

function Arrow({
  x1,
  x2,
  y,
  color = SLATE,
  dashed = false,
}: {
  x1: number;
  x2: number;
  y: number;
  color?: string;
  dashed?: boolean;
}) {
  return (
    <g>
      <line
        x1={x1}
        x2={x2 - 8}
        y1={y}
        y2={y}
        stroke={color}
        strokeWidth="2.5"
        strokeDasharray={dashed ? "6 5" : undefined}
      />
      <path d={`M${x2 - 10},${y - 6} L${x2},${y} L${x2 - 10},${y + 6} Z`} fill={color} />
    </g>
  );
}

/** Who does what: pricing engine, hedge provider and investor. */
export function HedgeFlowDiagram() {
  return (
    <Diagram
      label="Who does what. Investors send rate sheets and guides to the pricing engine. The pricing engine prices loans, runs the lock desk and lock policy. The hedge provider models pull-through, hedges with TBAs and advises on execution. A lock and pipeline feed from the pricing engine to the hedge provider is coming soon."
      caption={
        <>
          <strong>Who does what.</strong> The pricing engine prices and locks loans. The hedge
          provider measures and hedges the pipeline. The dashed link, a live feed of locks and
          prices to your hedge provider, is coming soon and will be built with hedge providers.
        </>
      }
      viewBox="0 0 720 230"
    >
      <Box
        x={10}
        y={30}
        w={190}
        h={130}
        fill="#e0ecff"
        title="Investors"
        lines={["Rate sheets, LLPAs", "Seller guides", "Lock policy"]}
      />
      <Box
        x={265}
        y={30}
        w={190}
        h={130}
        fill={NAVY}
        dark
        title="Pricing engine"
        lines={["Prices every loan", "Lock desk, lock policy", "Price history per lock"]}
      />
      <Box
        x={520}
        y={30}
        w={190}
        h={130}
        fill="#d1fae5"
        title="Hedge provider"
        lines={["Pull-through models", "TBA hedges, coverage", "Execution advice"]}
      />
      <Arrow x1={200} x2={265} y={95} color={BLUE} />
      <Arrow x1={455} x2={520} y={95} color={GREEN} dashed />
      <rect x={462} y={170} width={110} height={24} rx="12" fill="#fef3c7" />
      <text x={517} y={186} fontSize="12" fontWeight="700" textAnchor="middle" fill="#92400e">
        Coming soon
      </text>
      <text x={232} y={210} fontSize="12" textAnchor="middle" fill={SLATE}>
        Sheets in
      </text>
      <text x={360} y={210} fontSize="12" textAnchor="middle" fill={SLATE}>
        Ratesboard today
      </text>
    </Diagram>
  );
}

/** Locked pipeline, expected to close, hedge size (illustrative). */
export function PullThroughDiagram() {
  const bars = [
    { label: "Locked pipeline", value: 100, color: BLUE, note: "$100M" },
    { label: "Expected to fund (80%)", value: 80, color: GREEN, note: "$80M" },
    { label: "Fallout (20%)", value: 20, color: RED, note: "$20M" },
  ];
  return (
    <Diagram
      label="A $100 million locked pipeline with 80% expected pull-through: $80 million expected to fund and hedged, $20 million expected fallout."
      caption={
        <>
          <strong>Pull-through sizes the hedge.</strong> With 80% expected pull-through, about $80M
          of a $100M locked pipeline is hedged. Illustrative numbers.
        </>
      }
      viewBox="0 0 720 200"
    >
      {bars.map((b, i) => (
        <g key={b.label}>
          <text x="10" y={45 + i * 60} fontSize="14" fontWeight="600" fill={NAVY}>
            {b.label}
          </text>
          <rect x="210" y={22 + i * 60} width={b.value * 4.2} height="34" rx="8" fill={b.color} />
          <text
            x={220 + b.value * 4.2}
            y={45 + i * 60}
            fontSize="14"
            fontWeight="700"
            fill={NAVY}
            className="mono"
          >
            {b.note}
          </text>
        </g>
      ))}
    </Diagram>
  );
}

/** Best efforts vs mandatory: who carries what. */
export function ExecutionCompareDiagram() {
  const rows = [
    ["Price", "Lower", "Higher"],
    ["Rate risk after lock", "Investor", "Lender (hedged)"],
    ["Fallout cost", "None", "Pair-off fees"],
    ["Needs", "A pricing engine", "Hedge provider, warehouse"],
  ];
  return (
    <Diagram
      label="Best efforts versus mandatory. Best efforts: lower price, investor carries rate risk, no fallout cost. Mandatory: higher price, lender carries rate risk and hedges it, pair-off fees when a loan does not deliver, needs a hedge provider and warehouse line."
      caption={
        <>
          <strong>Best efforts vs. mandatory, at a glance.</strong> Mandatory pays more because the
          lender takes on the risk the investor carried.
        </>
      }
      viewBox="0 0 720 250"
    >
      <rect x="230" y="10" width="230" height="40" rx="10" fill="#e0ecff" />
      <rect x="480" y="10" width="230" height="40" rx="10" fill="#d1fae5" />
      <text x="345" y="36" fontSize="15" fontWeight="700" textAnchor="middle" fill={NAVY}>
        Best efforts
      </text>
      <text x="595" y="36" fontSize="15" fontWeight="700" textAnchor="middle" fill={NAVY}>
        Mandatory
      </text>
      {rows.map(([k, a, b], i) => (
        <g key={k}>
          <rect
            x="10"
            y={62 + i * 46}
            width="700"
            height="40"
            rx="8"
            fill={i % 2 ? "#ffffff" : "#f1f5f9"}
          />
          <text x="22" y={87 + i * 46} fontSize="14" fontWeight="600" fill={NAVY}>
            {k}
          </text>
          <text x="345" y={87 + i * 46} fontSize="14" textAnchor="middle" fill={SLATE}>
            {a}
          </text>
          <text x="595" y={87 + i * 46} fontSize="14" textAnchor="middle" fill={SLATE}>
            {b}
          </text>
        </g>
      ))}
    </Diagram>
  );
}

/** Where basis points leak (illustrative). */
export function LeakageDiagram() {
  const items = [
    { label: "Concessions", bp: 4 },
    { label: "Stale prices", bp: 3 },
    { label: "Relocks and extensions", bp: 2.5 },
    { label: "Best execution misses", bp: 3.5 },
    { label: "Pair-offs and fallout", bp: 2 },
  ];
  return (
    <Diagram
      label="Illustrative basis point leaks per loan: concessions 4, stale prices 3, relocks and extensions 2.5, best execution misses 3.5, pair-offs and fallout 2."
      caption={
        <>
          <strong>Small leaks add up.</strong> A few basis points from each source can cost more
          than the whole pricing engine. Illustrative numbers, not a benchmark.
        </>
      }
      viewBox="0 0 720 260"
    >
      {items.map((it, i) => (
        <g key={it.label}>
          <text x="10" y={36 + i * 46} fontSize="14" fontWeight="600" fill={NAVY}>
            {it.label}
          </text>
          <rect
            x="240"
            y={16 + i * 46}
            width={it.bp * 95}
            height="30"
            rx="8"
            fill={i % 2 ? AMBER : RED}
            opacity="0.9"
          />
          <text
            x={250 + it.bp * 95}
            y={37 + i * 46}
            fontSize="14"
            fontWeight="700"
            fill={NAVY}
            className="mono"
          >
            {it.bp} bp
          </text>
        </g>
      ))}
    </Diagram>
  );
}

/** From investor files to a price on every loan. */
export function RateSheetFlowDiagram() {
  return (
    <Diagram
      label="Investor rate sheets, LLPAs and guides arrive as PDFs and spreadsheets. Ratesboard imports them every day, flags what changed and warns on older files, then prices every loan from the current sheet."
      caption={
        <>
          <strong>From investor files to a price.</strong> Sheets arrive as PDFs and spreadsheets,
          are imported daily with changes flagged, and every price traces back to the sheet it came
          from.
        </>
      }
      viewBox="0 0 720 190"
    >
      <Box
        x={10}
        y={20}
        w={200}
        h={130}
        fill="#e0ecff"
        title="Investor files"
        lines={["Rate sheets (PDF, Excel)", "LLPA grids", "Guides, lock policy"]}
      />
      <Box
        x={260}
        y={20}
        w={200}
        h={130}
        fill={NAVY}
        dark
        title="Daily import"
        lines={["Changes flagged", "Older files warned", "Auto-import"]}
      />
      <Box
        x={510}
        y={20}
        w={200}
        h={130}
        fill="#d1fae5"
        title="Every loan priced"
        lines={["Price traced to sheet", "Best price by investor", "Full breakdown"]}
      />
      <Arrow x1={210} x2={260} y={85} color={BLUE} />
      <Arrow x1={460} x2={510} y={85} color={GREEN} />
    </Diagram>
  );
}

/** Buy-up / buy-down: the three choices for the leftover strip. */
export function BuyUpDownDiagram() {
  return (
    <Diagram
      label="The leftover strip between note rate and MBS coupon has three uses: buy down the guarantee fee (pay the agency now, lower ongoing fee), retain it as excess servicing, or buy up the guarantee fee (cash from the agency now, higher ongoing fee). Pick the one with the best total price on each loan."
      caption={
        <>
          <strong>Three choices for the leftover strip.</strong> Each gives a different total price
          for the same loan, so the comparison belongs in every quote.
        </>
      }
      viewBox="0 0 720 250"
    >
      <Box
        x={10}
        y={20}
        w={215}
        h={120}
        fill="#fee2e2"
        title="Buy down g-fee"
        lines={["Pay the agency now", "Lower ongoing fee"]}
      />
      <Box
        x={252}
        y={20}
        w={215}
        h={120}
        fill="#e0ecff"
        title="Retain excess servicing"
        lines={["Keep the strip", "in the servicing asset"]}
      />
      <Box
        x={495}
        y={20}
        w={215}
        h={120}
        fill="#d1fae5"
        title="Buy up g-fee"
        lines={["Cash from the agency now", "Higher ongoing fee"]}
      />
      <path
        d="M117,140 L117,175 L603,175 L603,140 M360,140 L360,175"
        fill="none"
        stroke={SLATE}
        strokeWidth="2"
      />
      <line x1="360" x2="360" y1="175" y2="195" stroke={SLATE} strokeWidth="2" />
      <rect x="215" y="195" width="290" height="40" rx="20" fill={NAVY} />
      <text x="360" y="221" fontSize="14" fontWeight="700" textAnchor="middle" fill="#ffffff">
        Best total price, loan by loan
      </text>
    </Diagram>
  );
}

/** Spec pool pay-ups by loan balance tier (illustrative). */
export function PayUpDiagram() {
  const tiers = [
    { label: "≤ $85K", ticks: 1.5 },
    { label: "≤ $110K", ticks: 1.2 },
    { label: "≤ $150K", ticks: 0.9 },
    { label: "≤ $200K", ticks: 0.6 },
    { label: "TBA", ticks: 0 },
  ];
  return (
    <Diagram
      label="Illustrative spec pool pay-ups by loan balance tier, in points over TBA: 85 thousand or less 1.5, 110 thousand 1.2, 150 thousand 0.9, 200 thousand 0.6, generic TBA 0."
      caption={
        <>
          <strong>Smaller balances, bigger pay-ups.</strong> Loan balance pools trade above TBA
          because they prepay slower. Illustrative numbers; real pay-ups move with the market.
        </>
      }
      viewBox="0 0 720 240"
    >
      {tiers.map((t, i) => {
        const x = 40 + i * 135;
        const h = t.ticks * 110;
        return (
          <g key={t.label}>
            <rect
              x={x}
              y={190 - h}
              width="95"
              height={Math.max(h, 3)}
              rx="8"
              fill={i === 4 ? SLATE : GREEN}
              opacity={1 - i * 0.12}
            />
            <text
              x={x + 47}
              y={180 - h}
              fontSize="14"
              fontWeight="700"
              textAnchor="middle"
              fill={NAVY}
              className="mono"
            >
              +{t.ticks.toFixed(1)}
            </text>
            <text x={x + 47} y="215" fontSize="13" textAnchor="middle" fill={NAVY}>
              {t.label}
            </text>
          </g>
        );
      })}
    </Diagram>
  );
}
