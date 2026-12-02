"use client";

import { useState } from "react";

type Layer = { name: string; bp: number };

const START: Layer[] = [
  { name: "Company default", bp: -75 },
  { name: "Retail channel", bp: -5 },
  { name: "Austin branch", bp: 12.5 },
  { name: "Jumbo products", bp: -2.5 },
];

const MORE: Layer[] = [
  { name: "Loan officer tier: Senior", bp: 3 },
  { name: "Investor B products", bp: -1.5 },
  { name: "Builder program", bp: 4 },
];

function formatBp(bp: number): string {
  return `${bp < 0 ? "−" : "+"}${Math.abs(bp).toFixed(1)} bp`;
}

/** Margin layers for one loan, each a line. "Add a layer" appends sample layers. Sample numbers only. */
export function MarginLayersDemo() {
  const [added, setAdded] = useState(0);
  const layers = [...START, ...MORE.slice(0, added)];
  const net = layers.reduce((sum, layer) => sum + layer.bp, 0);
  const indent = (index: number) => ({ marginLeft: `${Math.min(index, 5) * 0.875}rem` });

  return (
    <div className="demo-panel">
      <div className="demo-panel__cap">
        <span>Margin layers for this loan</span>
        <span className="illus">Illustrative</span>
      </div>
      <ul className="layers">
        {layers.map((layer, index) => (
          <li key={layer.name} style={indent(index)}>
            <span className="layers__lvl">L{index + 1}</span>
            <span>{layer.name}</span>
            <span className={`num ${layer.bp < 0 ? "is-neg" : "is-pos"}`}>{formatBp(layer.bp)}</span>
          </li>
        ))}
        {added < MORE.length ? (
          <li className="layers__add" style={indent(layers.length)}>
            <button type="button" onClick={() => setAdded((count) => count + 1)}>
              <span className="layers__lvl">L{layers.length + 1}</span>
              <span>Add a layer</span>
              <span aria-hidden="true">+</span>
            </button>
          </li>
        ) : null}
      </ul>
      <div className="layers__sum" aria-live="polite">
        <span>Net margin</span>
        <span className="num">{formatBp(net)}</span>
      </div>
    </div>
  );
}
