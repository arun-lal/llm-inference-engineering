"use client";

import { useState } from "react";

// PagedAttention in one picture: the cache grows in fixed blocks of 16 token slots,
// so at most 15 slots per request are ever unused, instead of a max-length buffer.
const BLOCK = 16;
const MAX = 2048; // a typical max-length reservation, for the comparison

export default function PagedBlocks() {
  const [n, setN] = useState(33);
  const blocks = Math.ceil(n / BLOCK);
  const unused = blocks * BLOCK - n;

  return (
    <figure className="pd pg" aria-labelledby="pg-cap">
      <div className="pd__bar">
        <label className="att__ctl">
          <span className="pd__label">Cached positions</span>
          <input type="range" min={1} max={96} value={n} onChange={(e) => setN(+e.target.value)} aria-label="Cached positions" />
          <output>{n}</output>
        </label>
        <span className="pd__phase">{blocks} {blocks === 1 ? "block" : "blocks"} of {BLOCK}</span>
      </div>

      <div className="pg__blocks" role="img" aria-label={`${n} positions fill ${blocks} blocks of ${BLOCK} slots; ${unused} slots unused`}>
        {Array.from({ length: blocks }, (_, b) => (
          <div className="pg__block" key={b}>
            <span className="pd__label">Block {b + 1}</span>
            <div>
              {Array.from({ length: BLOCK }, (_, j) => (
                <i key={j} className={b * BLOCK + j < n ? "is-on" : undefined} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <p id="pg-cap" className="pd__read">
        <b>{unused}</b> unused {unused === 1 ? "slot" : "slots"} in the last block.
        {" "}<span className="muted">A buffer reserved for {MAX.toLocaleString("en")} positions would leave {(MAX - n).toLocaleString("en")} unused.</span>
      </p>
    </figure>
  );
}
