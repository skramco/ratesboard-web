import Link from "next/link";
import { HEDGE_ROADMAP } from "@/lib/hedge-roadmap";

type HedgeRoadmapProps = {
  /** Show only these items (by index in HEDGE_ROADMAP). Defaults to all. */
  only?: number[];
  title?: string;
};

/** The capital markets features Ratesboard is building to work with independent hedge providers. */
export function HedgeRoadmap({ only, title = "Coming soon: built to work with your hedge provider" }: HedgeRoadmapProps) {
  const items = only ? only.map((i) => HEDGE_ROADMAP[i]) : HEDGE_ROADMAP;
  return (
    <aside className="hedge-roadmap" aria-label="Coming soon">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>
            {item}
            <span className="soon-pill">Coming soon</span>
          </li>
        ))}
      </ul>
      <p className="hedge-roadmap__note">
        Ratesboard is an independent pricing engine. It does not hedge or trade, and it is not
        trying to replace your hedge advisor. These features are being designed to work alongside
        independent hedge providers: your advisor keeps the trade, Ratesboard keeps the price, the
        lock and the data clean. Hedge providers who want to build them with us,{" "}
        <Link href="/contact">get in touch</Link>.
      </p>
    </aside>
  );
}
