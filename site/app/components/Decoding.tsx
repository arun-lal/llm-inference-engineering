"use client";

// Module 1's experiments: softmax, sampling, temperature, Top-K, Top-P, penalties, stopping and the whole loop.
// Probabilities are yellow bars, the chosen or highest token is ink, excluded tokens are grey, and whatever
// changes a score (a penalty, a threshold) is vermilion. Numbers and logic follow the original notebook.
import { useState } from "react";

const softmax = (xs: number[], t = 1) => {
  if (t === 0) {
    const best = xs.indexOf(Math.max(...xs));
    return xs.map((_, i) => (i === best ? 1 : 0));
  }
  const m = Math.max(...xs), e = xs.map((x) => Math.exp((x - m) / t)), s = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / s);
};
const pc = (p: number, d = 1) => `${(p * 100).toFixed(d)}%`;
const vis = (t: string) => t.trim();

type Tone = "on" | "top" | "off";
function Bar({ label, p, tone = "on", value, note }: { label: React.ReactNode; p: number; tone?: Tone; value?: string; note?: React.ReactNode }) {
  return (
    <div className="dw-row">
      <span className="dw-row__l">{label}{note && <small>{note}</small>}</span>
      <span className={`dw-bar dw-bar--${tone}`}><i style={{ width: `${Math.max(0, Math.min(1, p)) * 100}%` }} /></span>
      <span className="dw-row__v">{value ?? pc(p)}</span>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, show, disabled }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; show?: string; disabled?: boolean }) {
  return (
    <label className="att__ctl dw-ctl">
      <span className="pd__label">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(+e.target.value)} />
      <output>{show ?? value}</output>
    </label>
  );
}

const Prompt = ({ text }: { text: string }) => <p className="dw-prompt"><span className="pd__label">Prompt</span> {text}</p>;

/* 1.2 softmax playground */
const S_NAMES = ["Berlin", "Munich", "Frankfurt", "London", "Apple"];
const S_INIT = [8.2, 4.5, 3.8, 1.2, -2.1];
export function SoftmaxPlayground() {
  const [z, setZ] = useState(S_INIT);
  const p = softmax(z);
  const top = p.indexOf(Math.max(...p));
  return (
    <div className="pd dw">
      <div className="pd__bar">
        <span className="pd__label">Drag a logit; softmax recomputes every probability</span>
        <button className="btn btn--secondary" onClick={() => setZ(S_INIT)}>Reset</button>
      </div>
      <div className="dw-grid">
        {S_NAMES.map((n, i) => (
          <div className="dw-soft" key={n}>
            <label className="dw-soft__in">
              <b>{n}</b>
              <input type="range" min={-10} max={10} step={0.1} value={z[i]} aria-label={`${n} logit`} onChange={(e) => setZ(z.map((v, j) => (j === i ? +e.target.value : v)))} />
              <output className="dw-mono">{z[i].toFixed(1)}</output>
            </label>
            <Bar label="" p={p[i]} tone={i === top ? "top" : "on"} value={pc(p[i], 2)} />
          </div>
        ))}
      </div>
      <p className="pd__read">Total probability <b>100%</b> <span className="muted">· the logits can be anything; the probabilities always add up to one.</span></p>
    </div>
  );
}

/* 1.3 weighted lottery */
const L_NAMES = ["Berlin", "Munich", "Frankfurt", "Hamburg"];
const L_P = [0.7, 0.15, 0.1, 0.05];
export function SamplingLottery() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [last, setLast] = useState(-1);
  const total = counts.reduce((a, b) => a + b, 0);
  const draw = (n: number) => {
    const c = [...counts];
    let l = -1;
    for (let k = 0; k < n; k++) {
      const r = Math.random();
      l = r < 0.7 ? 0 : r < 0.85 ? 1 : r < 0.95 ? 2 : 3;
      c[l]++;
    }
    setCounts(c);
    setLast(l);
  };
  return (
    <div className="pd dw">
      <Prompt text="The capital of Germany is …" />
      <div className="dw-strip" aria-label="The lottery: Berlin 70%, Munich 15%, Frankfurt 10%, Hamburg 5%">
        {L_NAMES.map((n, i) => (
          <span key={n} style={{ flexGrow: L_P[i] }} className={last === i ? "is-hit" : undefined}>
            {L_P[i] >= 0.1 ? `${n} ${pc(L_P[i], 0)}` : pc(L_P[i], 0)}
          </span>
        ))}
      </div>
      <div className="dw-pair">
        <div className="dw-big" aria-live="polite">
          <span className="pd__label">Last drawn</span>
          <b>{last < 0 ? "—" : L_NAMES[last]}</b>
          <span className="pd__label">{total} {total === 1 ? "sample" : "samples"}</span>
        </div>
        <div>
          {L_NAMES.map((n, i) => (
            <Bar key={n} label={n} p={total ? counts[i] / total : 0} tone={i === last ? "top" : "on"} value={total ? `${counts[i]} · ${pc(counts[i] / total, 0)}` : "0"} note={`expected ${pc(L_P[i], 0)}`} />
          ))}
        </div>
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" onClick={() => draw(1)}>Sample next token</button>
        <button className="btn btn--secondary" onClick={() => draw(10)}>Sample 10</button>
        <button className="btn btn--secondary" onClick={() => { setCounts([0, 0, 0, 0]); setLast(-1); }}>Reset</button>
      </div>
    </div>
  );
}

/* 1.4 temperature */
const T_LOGITS = [3, 2, 1, 0];
export function TemperatureExplorer() {
  const [t, setT] = useState(1);
  const p = softmax(T_LOGITS, t);
  const status =
    t === 0 ? ["Greedy decoding", "Only the highest-scoring token can be selected."]
    : t < 0.7 ? ["Sharp distribution", "Berlin becomes much more likely."]
    : t <= 1 ? ["Natural distribution", "At temperature 1 the original softmax distribution is kept."]
    : ["Flatter distribution", "Less likely tokens get a greater chance of being selected."];
  return (
    <div className="pd dw">
      <Prompt text="The capital of Germany is …" />
      <div className="pd__bar dw-wrap">
        <Slider label="Temperature" value={t} min={0} max={3} step={0.05} onChange={setT} show={t.toFixed(2)} />
        <div className="dw-seg" role="group" aria-label="Presets">
          {[0, 0.1, 0.5, 1, 2].map((v) => (
            <button key={v} aria-pressed={t === v} onClick={() => setT(v)}>{v}</button>
          ))}
        </div>
      </div>
      <div>
        {L_NAMES.map((n, i) => (
          <Bar key={n} label={n} note={`logit ${T_LOGITS[i]}`} p={p[i]} tone={i === 0 ? "top" : "on"} value={pc(p[i], 2)} />
        ))}
      </div>
      <p className="pd__read" aria-live="polite"><b>{status[0]}.</b> <span className="muted">{status[1]}</span></p>
    </div>
  );
}

/* 1.5 Top-K and 1.6 Top-P share a six-token distribution */
const K_NAMES = ["Berlin", "Munich", "Frankfurt", "Hamburg", "London", "Paris"];
const K_P = [0.5, 0.25, 0.12, 0.07, 0.04, 0.02];
export function TopKExplorer() {
  const [k, setK] = useState(3);
  const mass = K_P.slice(0, k).reduce((a, b) => a + b, 0);
  return (
    <div className="pd dw">
      <Prompt text="The capital of Germany is …" />
      <Slider label="Top-K" value={k} min={1} max={6} step={1} onChange={setK} show={k === 1 ? "1 · greedy" : k === 6 ? "6 · all" : String(k)} />
      <div>
        <div className="dw-row dw-row--h" aria-hidden="true"><span>Token · original</span><span>After Top-K, renormalized</span><span></span></div>
        {K_NAMES.map((n, i) => (
          <Bar key={n} label={n} note={pc(K_P[i], 0)} p={i < k ? K_P[i] / mass : 0} tone={i < k ? (i === 0 ? "top" : "on") : "off"} value={i < k ? pc(K_P[i] / mass) : "excluded"} />
        ))}
      </div>
      <p className="pd__read">Kept mass before renormalizing <b>{pc(mass, 0)}</b> <span className="muted">· after renormalizing, the kept tokens add up to 100%.</span></p>
    </div>
  );
}

export function TopPExplorer() {
  const [tp, setTp] = useState(0.8);
  const cum = K_P.map((_, i) => K_P.slice(0, i + 1).reduce((a, b) => a + b, 0));
  const count = cum.findIndex((v) => v >= tp - 1e-9) + 1;
  const mass = cum[count - 1];
  let x = 0;
  return (
    <div className="pd dw">
      <Prompt text="The capital of Germany is …" />
      <Slider label="Top-P threshold" value={tp} min={0.05} max={1} step={0.05} onChange={(v) => setTp(+v.toFixed(2))} show={tp.toFixed(2)} />
      <div className="dw-mass" aria-label={`Probability mass: ${count} of 6 tokens kept, ${pc(mass, 0)} of the mass`}>
        {K_NAMES.map((n, i) => {
          const left = x;
          x += K_P[i];
          return <span key={n} className={i < count ? "is-on" : undefined} style={{ left: `${left * 100}%`, width: `${K_P[i] * 100}%` }}>{K_P[i] >= 0.12 ? n : ""}</span>;
        })}
        <i className="dw-mass__t" style={{ left: `${tp * 100}%` }}><em>{tp.toFixed(2)}</em></i>
      </div>
      <div className="dw-table">
        <table>
          <thead><tr><th>Token</th><th>Probability</th><th>Cumulative</th><th>Status</th><th>Final</th></tr></thead>
          <tbody>
            {K_NAMES.map((n, i) => (
              <tr key={n} className={i < count ? undefined : "is-off"}>
                <td>{n}</td><td>{pc(K_P[i], 0)}</td><td>{pc(cum[i], 0)}</td><td>{i < count ? "Keep" : "Drop"}</td><td>{i < count ? pc(K_P[i] / mass) : "0%"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="pd__read"><b>{count} of 6</b> tokens kept, covering <b>{pc(mass, 0)}</b> of the original mass.</p>
    </div>
  );
}

/* 1.7 frequency penalty */
const F_TOK = ["AI", "technology", "systems", "innovation"];
const F_Z = [4, 3.2, 2.8, 2.5];
const F_C = [4, 2, 1, 0];
export function FrequencyPenalty() {
  const [a, setA] = useState(0.5);
  const adj = F_Z.map((z, i) => z - a * F_C[i]);
  const p = softmax(adj);
  const top = p.indexOf(Math.max(...p));
  return (
    <div className="pd dw">
      <Slider label="Penalty strength αf" value={a} min={0} max={2} step={0.1} onChange={(v) => setA(+v.toFixed(1))} show={a.toFixed(1)} />
      <div className="dw-table">
        <table>
          <thead><tr><th>Token</th><th>Seen</th><th>Logit</th><th>Adjusted</th></tr></thead>
          <tbody>
            {F_TOK.map((n, i) => (
              <tr key={n}>
                <td>{n}</td><td>{F_C[i]}×</td><td>{F_Z[i].toFixed(1)}</td>
                <td className={F_C[i] > 0 && a > 0 ? "is-hit" : undefined}>{adj[i].toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        {F_TOK.map((n, i) => (
          <Bar key={n} label={n} p={p[i]} tone={i === top ? "top" : "on"} />
        ))}
      </div>
      <p className="pd__read"><span className="muted">Probabilities after softmax of the adjusted logits.</span></p>
    </div>
  );
}

/* 1.8 EOS and the token budget share one answer */
const EOS_SEQ = [" Berlin", " is", " the", " capital", " of", " Germany", ".", "<EOS>"];
function Tokens({ upto, hide }: { upto: number; hide?: boolean }) {
  return (
    <div className="dw-toks">
      {EOS_SEQ.map((t, i) => {
        const on = i < upto, eos = t === "<EOS>";
        return <span key={i} className={on ? (eos ? "is-eos" : "is-on") : undefined}>{!on && hide ? "···" : vis(t)}</span>;
      })}
    </div>
  );
}
export function EosStepper() {
  const [n, setN] = useState(0);
  const done = n === EOS_SEQ.length;
  const text = EOS_SEQ.slice(0, Math.min(n, 7)).join("").trim();
  return (
    <div className="pd dw">
      <Prompt text="What is the capital of Germany?" />
      <Tokens upto={n} hide />
      <p className="pd__read" aria-live="polite">
        <span className="pd__label">Output </span> <b className="dw-out">{text || "waiting to generate…"}</b>
      </p>
      <div className="pd__foot">
        <span className={`dw-state${done ? " is-done" : ""}`}>{done ? "Stopped: EOS detected" : n === 0 ? "Ready" : "Generating"} · {n} / 8 steps</span>
        <div className="btn-row">
          <button className="btn btn--primary" disabled={done} onClick={() => setN((v) => Math.min(v + 1, EOS_SEQ.length))}>Generate next token</button>
          <button className="btn btn--secondary" onClick={() => setN(0)}>Reset</button>
        </div>
      </div>
    </div>
  );
}
export function TokenBudget() {
  const [lim, setLim] = useState(5);
  const done = lim >= EOS_SEQ.length;
  return (
    <div className="pd dw">
      <Slider label="max_new_tokens" value={lim} min={1} max={10} step={1} onChange={setLim} />
      <Tokens upto={lim} />
      <p className="pd__read">
        <span className="pd__label">Returned </span> <b className="dw-out">{EOS_SEQ.slice(0, Math.min(lim, 7)).join("").trim()}</b>
      </p>
      <span className={`dw-state${done ? " is-done" : " is-cut"}`}>{done ? "Stopped naturally at EOS" : "Token limit reached: the answer is cut off"}</span>
    </div>
  );
}

/* 1.9 the mini inference engine */
const V = [" Berlin", " Munich", " Frankfurt", ".", "<EOS>"];
const SPECS = [
  { id: "temp", name: "Temperature", value: 1, min: 0, max: 2, step: 0.1 },
  { id: "k", name: "Top-K", value: 5, min: 1, max: 5, step: 1 },
  { id: "p", name: "Top-P", value: 0.9, min: 0.05, max: 1, step: 0.05 },
  { id: "budget", name: "Token budget", value: 8, min: 1, max: 12, step: 1 },
  { id: "freq", name: "Frequency penalty", value: 0, min: 0, max: 2, step: 0.1 },
  { id: "presence", name: "Presence penalty", value: 0, min: 0, max: 2, step: 0.1 },
] as const;
type Cfg = Record<(typeof SPECS)[number]["id"], number>;
function distribution(hist: number[], c: Cfg) {
  const last = hist.length ? hist[hist.length - 1] : -1;
  // illustrative logits: a city first, then a full stop, then the end of the sequence
  const logits = last === -1 ? [4, 2.5, 1.5, -3, -4] : last === 3 ? [-2, -2, -2, -1, 5] : [-1, -1, -1, 4, 1];
  const counts = V.map((_, i) => hist.filter((x) => x === i).length);
  const adjusted = logits.map((z, i) => z - c.freq * counts[i] - c.presence * (counts[i] > 0 ? 1 : 0));
  const ranked = adjusted.map((z, i) => ({ z, i })).sort((a, b) => b.z - a.z).slice(0, c.k);
  const w = ranked.map((x) => Math.exp((x.z - ranked[0].z) / Math.max(c.temp, 0.01)));
  const sw = w.reduce((a, b) => a + b, 0);
  const dist = w.map((x) => x / sw);
  let count = ranked.length;
  if (c.temp === 0) count = 1;
  else if (c.p < 1) {
    let cum = 0;
    for (let i = 0; i < dist.length; i++) {
      cum += dist[i];
      if (cum >= c.p - 1e-9) { count = i + 1; break; }
    }
  }
  const mass = dist.slice(0, count).reduce((a, b) => a + b, 0);
  const final = V.map((_, i) => {
    const at = ranked.findIndex((x) => x.i === i);
    return at >= 0 && at < count ? dist[at] / mass : 0;
  });
  return { logits, adjusted, final };
}
export function MiniEngine() {
  const [cfg, setCfg] = useState<Cfg>(Object.fromEntries(SPECS.map((s) => [s.id, s.value])) as Cfg);
  const [hist, setHist] = useState<number[]>([]);
  const eos = hist.includes(4);
  const done = eos || hist.length >= cfg.budget;
  const d = distribution(hist, cfg);
  const top = d.final.indexOf(Math.max(...d.final));
  const next = () => {
    if (done) return;
    let r = Math.random(), id = top;
    for (let i = 0; i < d.final.length; i++) {
      r -= d.final[i];
      if (d.final[i] > 0 && r < 0) { id = i; break; }
    }
    setHist([...hist, id]);
  };
  const fmt = (id: string, v: number) => (id === "p" ? v.toFixed(2) : id === "k" || id === "budget" ? String(v) : v.toFixed(1));
  return (
    <div className="pd dw">
      <p className="dw-prompt" aria-live="polite">
        <span className="pd__label">Context</span> The capital of Germany is<b className="dw-gen">{hist.filter((i) => i !== 4).map((i) => V[i]).join("")}</b>
        {eos && <span className="dw-eos">EOS</span>}
      </p>
      <div className="dw-controls">
        {SPECS.map((s) => (
          <Slider key={s.id} label={s.name} value={cfg[s.id]} min={s.min} max={s.max} step={s.step} disabled={hist.length > 0}
            onChange={(v) => setCfg({ ...cfg, [s.id]: +v.toFixed(2) })} show={fmt(s.id, cfg[s.id])} />
        ))}
      </div>
      {!done ? (
        <>
          <div className="pd__bar"><b className="dw-step">Next-token prediction · step {hist.length + 1}</b><span className="pd__label">{cfg.temp === 0 ? "Greedy mode" : "Sampling mode"}</span></div>
          <div className="dw-table">
            <table>
              <thead><tr><th>Token</th><th>Logit</th><th>Adjusted</th><th>Final P</th></tr></thead>
              <tbody>
                {V.map((n, i) => (
                  <tr key={n} className={d.final[i] > 0 ? undefined : "is-off"}>
                    <td>{vis(n)}</td><td>{d.logits[i].toFixed(2)}</td>
                    <td className={d.adjusted[i] !== d.logits[i] ? "is-hit" : undefined}>{d.adjusted[i].toFixed(2)}</td>
                    <td>{pc(d.final[i])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>{V.map((n, i) => <Bar key={n} label={vis(n)} p={d.final[i]} tone={d.final[i] > 0 ? (i === top ? "top" : "on") : "off"} />)}</div>
        </>
      ) : (
        <p className="dw-state is-done">{eos ? "Stopped: EOS detected" : "Stopped: token budget used up"}</p>
      )}
      <div className="pd__foot">
        <span className="pd__label">Generated {hist.length} / {cfg.budget}{hist.length > 0 && !done ? " · reset to change the settings" : ""}</span>
        <div className="btn-row">
          <button className="btn btn--primary" disabled={done} onClick={next}>Generate next token</button>
          <button className="btn btn--secondary" onClick={() => setHist([])}>Reset</button>
        </div>
      </div>
    </div>
  );
}
