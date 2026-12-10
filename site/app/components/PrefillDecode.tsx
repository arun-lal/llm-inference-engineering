"use client";

import { useState } from "react";

// The chapter's toy example: prompt A B C, then D, E, F, G are predicted one at a time.
// Without a cache every step re-runs the whole prefix; with one, each step runs only the newest token.
const SEQ = ["A", "B", "C", "D", "E", "F", "G"];
const PROMPT = 3;
const STEPS = SEQ.length - PROMPT; // predictions of D, E, F, G

export default function PrefillDecode() {
  const [step, setStep] = useState(0); // 0 = prefill (predicts D)
  const [cached, setCached] = useState(true);

  const known = PROMPT + step; // positions in the context at this step
  const predicts = SEQ[known];
  const processed = (s: number) => (cached ? (s === 0 ? PROMPT : 1) : PROMPT + s);
  const total = Array.from({ length: step + 1 }, (_, s) => processed(s)).reduce((a, b) => a + b, 0);
  const runsNow = (i: number) => (cached ? (step === 0 ? i < PROMPT : i === known - 1) : i < known);

  return (
    <figure className="pd" aria-labelledby="pd-cap">
      <div className="pd__bar">
        <div className="kv__seg" role="radiogroup" aria-label="Generation mode">
          <button type="button" role="radio" aria-checked={!cached} onClick={() => setCached(false)}>Naive</button>
          <button type="button" role="radio" aria-checked={cached} onClick={() => setCached(true)}>KV cache</button>
        </div>
        <span className="pd__phase">{step === 0 ? "Prefill" : `Decode step ${step}`}</span>
      </div>

      <div className="pd__grid" role="img" aria-label={`${step === 0 ? "Prefill" : `Decode step ${step}`}: ${cached ? "with" : "without"} a cache, ${processed(step)} positions run through the model to predict ${predicts}`}>
        <span className="pd__label">Positions</span>
        <div className="pd__cells">
          {SEQ.map((t, i) => (
            <span
              key={t}
              className={["pd__cell", i < known ? "is-in" : "", runsNow(i) ? "is-run" : "", i === known ? "is-next" : ""].join(" ")}
            >
              {i === known ? "?" : t}
            </span>
          ))}
        </div>
        <span className="pd__label">KV cache</span>
        <div className="pd__cells">
          {SEQ.map((t, i) => (
            <span key={t} className={["pd__cell", "pd__cell--kv", cached && i < known ? "is-kv" : ""].join(" ")}>
              {cached && i < known ? `K${t} V${t}` : ""}
            </span>
          ))}
        </div>
      </div>

      <div className="pd__foot">
        <p id="pd-cap" className="pd__read">
          Runs <b>{processed(step)}</b> {processed(step) === 1 ? "position" : "positions"} to predict <b>{predicts}</b>.
          {" "}<span className="muted">So far: {total} of {cached ? 6 : 18} for all four predictions.</span>
        </p>
        <div className="btn-row">
          <button type="button" className="btn btn--secondary" onClick={() => setStep(0)} disabled={step === 0}>Back to prefill</button>
          <button type="button" className="btn btn--primary" onClick={() => setStep((s) => Math.min(STEPS - 1, s + 1))} disabled={step === STEPS - 1}>Run the next step</button>
        </div>
      </div>
    </figure>
  );
}
