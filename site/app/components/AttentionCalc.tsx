"use client";

import { useState } from "react";

// The chapter's worked example: three fixed keys and values, one 2-d query you can turn.
const KEYS = [[1, 0], [0, 1], [-1, 0]];
const VALUES = [[2, 0], [0, 2], [1, 1]];

export default function AttentionCalc() {
  const [deg, setDeg] = useState(0);
  const a = (deg * Math.PI) / 180;
  const q = [Math.cos(a), Math.sin(a)];
  const scores = KEYS.map((k) => (q[0] * k[0] + q[1] * k[1]) / Math.sqrt(2));
  const e = scores.map(Math.exp);
  const sum = e.reduce((x, y) => x + y, 0);
  const p = e.map((v) => v / sum);
  const out = [0, 1].map((j) => p.reduce((s, w, i) => s + w * VALUES[i][j], 0));
  const f = (v: number, d = 2) => v.toFixed(d);

  return (
    <figure className="pd att" aria-labelledby="att-cap">
      <div className="pd__bar">
        <label className="att__ctl">
          <span className="pd__label">Query angle</span>
          <input type="range" min={0} max={180} value={deg} onChange={(ev) => setDeg(+ev.target.value)} aria-label="Query angle in degrees" />
          <output>{deg}°</output>
        </label>
        <span className="pd__phase">Q = ({f(q[0])}, {f(q[1])})</span>
      </div>

      <div className="att__rows">
        <div className="att__row att__row--h" aria-hidden="true">
          <span>Key</span><span>Q·K / √2</span><span>Softmax weight</span><span></span>
        </div>
        {KEYS.map((k, i) => (
          <div className="att__row" key={i}>
            <span><b>K{i + 1}</b> ({k.join(", ")})</span>
            <code>{f(scores[i], 3)}</code>
            <span className="att__bar"><i style={{ width: `${p[i] * 100}%` }} /></span>
            <span className="att__pct">{(p[i] * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>

      <p id="att-cap" className="pd__read">
        Output = Σ weight × V = <b>({f(out[0], 3)}, {f(out[1], 3)})</b>
        {" "}<span className="muted">with values V1 (2, 0), V2 (0, 2), V3 (1, 1).</span>
      </p>
    </figure>
  );
}
