"use client";

import { useId, useState } from "react";
import { MODELS } from "@/lib/site";

const CONTEXTS = [512, 1024, 2048, 4096, 8192, 16384, 32768, 65536, 131072];
const BATCHES = [1, 2, 4, 8, 16, 32, 64];
const DTYPES = [
  { id: "bf16", label: "BF16", bytes: 2 },
  { id: "fp8", label: "FP8", bytes: 1 },
];
const GPU = { name: "H100 80 GB", bytes: 80e9 };

const GiB = 1024 ** 3;
function fmt(bytes: number) {
  if (bytes >= GiB) return `${(bytes / GiB).toLocaleString("en", { maximumFractionDigits: 2 })} GiB`;
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toLocaleString("en", { maximumFractionDigits: 1 })} MiB`;
  return `${(bytes / 1024).toLocaleString("en", { maximumFractionDigits: 0 })} KiB`;
}
const tokens = (n: number) => n.toLocaleString("en");

/** The KV cache memory calculator: M = 2 · L · B · S · H_kv · d_h · b. */
export default function KvCalculator({ framed = true }: { framed?: boolean }) {
  const uid = useId();
  const [modelId, setModelId] = useState(MODELS[0].id);
  const [ctxIdx, setCtxIdx] = useState(4);
  const [batchIdx, setBatchIdx] = useState(0);
  const [dtype, setDtype] = useState(DTYPES[0]);

  const m = MODELS.find((x) => x.id === modelId)!;
  const S = CONTEXTS[ctxIdx];
  const B = BATCHES[batchIdx];
  const perTokenLayer = 2 * m.kvHeads * m.headDim * dtype.bytes;
  const perToken = perTokenLayer * m.layers;
  const total = perToken * S * B;
  const weights = m.params * 2; // BF16 weights
  const used = weights + total;
  const over = used > GPU.bytes;
  const pct = (x: number) => `${Math.min(100, (x / Math.max(used, GPU.bytes)) * 100).toFixed(2)}%`;

  const body = (
    <div className="kv">
      <div className="kv__list" role="group" aria-label="Model">
        <p className="t-label kv__head">Models</p>
        {MODELS.map((x) => (
          <button
            key={x.id}
            type="button"
            className="kv__model"
            aria-pressed={x.id === modelId}
            onClick={() => setModelId(x.id)}
          >
            <b>{x.name}</b>
            <span>{x.layers} layers · {x.kvHeads} KV heads · d {x.headDim}</span>
          </button>
        ))}
      </div>

      <div className="kv__main">
        <div className="kv__controls">
          <label className="kv__field" htmlFor={`${uid}-ctx`}>
            <span>Context length</span>
            <output>{tokens(S)} tokens</output>
            <input id={`${uid}-ctx`} type="range" min={0} max={CONTEXTS.length - 1} value={ctxIdx} onChange={(e) => setCtxIdx(+e.target.value)} />
          </label>
          <label className="kv__field" htmlFor={`${uid}-batch`}>
            <span>Concurrent sequences</span>
            <output>{B}</output>
            <input id={`${uid}-batch`} type="range" min={0} max={BATCHES.length - 1} value={batchIdx} onChange={(e) => setBatchIdx(+e.target.value)} />
          </label>
          <div className="kv__field" role="radiogroup" aria-label="KV cache precision">
            <span>Cache precision</span>
            <div className="kv__seg">
              {DTYPES.map((d) => (
                <button key={d.id} type="button" role="radio" aria-checked={d.id === dtype.id} onClick={() => setDtype(d)}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="kv__formula" aria-label={`2 times ${m.layers} layers times ${B} sequences times ${S} tokens times ${m.kvHeads} KV heads times ${m.headDim} times ${dtype.bytes} bytes`}>
          2 × <b>{m.layers}</b> × <b>{B}</b> × <b>{tokens(S)}</b> × <b>{m.kvHeads}</b> × <b>{m.headDim}</b> × <b>{dtype.bytes}</b> B
        </p>

        <dl className="kv__out" aria-live="polite">
          <div><dt>Per token, all layers</dt><dd>{fmt(perToken)}</dd></div>
          <div><dt>KV cache</dt><dd className="kv__big">{fmt(total)}</dd></div>
          <div><dt>Weights in BF16</dt><dd>{fmt(weights)}</dd></div>
        </dl>

        <div className="kv__bar" role="img" aria-label={`Weights ${fmt(weights)} plus KV cache ${fmt(total)} against one ${GPU.name}`}>
          <i className="kv__w" style={{ width: pct(weights) }} />
          <i className="kv__c" style={{ width: pct(total) }} />
          <span className="kv__gpu" style={{ left: pct(GPU.bytes) }} />
        </div>
        <p className="kv__note">
          {over
            ? `${fmt(used)} in all: more than one ${GPU.name} holds, before activations and runtime overhead.`
            : `${fmt(used)} of one ${GPU.name}, before activations and runtime overhead.`}
        </p>
      </div>
    </div>
  );

  if (!framed) return body;
  return (
    <div className="app-win ui" data-visual>
      <div className="app-win__bar">
        <span className="app-win__dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>KV cache memory</span>
        <span className="app-win__sp" />
        <span>{m.name} · {dtype.label}</span>
      </div>
      {body}
    </div>
  );
}
