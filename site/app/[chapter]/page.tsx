// A module's overview: the question it answers, its lessons by group, what is still to come, and its tools
// (Module 1's generation loop, Module 3's KV cache calculator, Module 6's lab roadmap).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocShell from "../components/DocShell";
import Arrow from "../components/Arrow";
import KvCalculator from "../components/KvCalculator";
import { CHAPTERS, LABS, SITE, chapterNo, groupsOf, locate, sectionHref, sectionNo } from "@/lib/site";
import { FIGURES } from "@/lib/figures";
import { chapterBySlug, moduleTotals, sectionCounts } from "@/lib/chapters";

export const dynamicParams = false;
export function generateStaticParams() {
  return CHAPTERS.map((ch) => ({ chapter: ch.slug }));
}

type Params = { params: Promise<{ chapter: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { chapter } = await params;
  const ch = CHAPTERS.find((c) => c.slug === chapter);
  if (!ch) return {};
  return { title: `Module ${chapterNo(ch)}: ${ch.title} · ${SITE.name}`, description: `${ch.question} ${ch.line}` };
}

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const pad = (n: number) => String(n).padStart(2, "0");
const STATUS = { complete: "Complete", "early notes": "Early notes", planned: "Planned" } as const;
// topics a module will cover, from its line ("Quantization, FlashAttention, … and speculative decoding.")
const topicsOf = (line: string) => line.replace(/\.$/, "").replace(/^The /, "").split(/, | and /).map((t) => t[0].toUpperCase() + t.slice(1));

export default async function ModulePage({ params }: Params) {
  const { chapter } = await params;
  const ch = CHAPTERS.find((c) => c.slug === chapter);
  if (!ch) notFound();
  const n = chapterNo(ch);
  const total = moduleTotals(ch.sections.map((s) => s.slug));
  const minutes = ch.sections.reduce((m, s) => m + (chapterBySlug(s.slug)?.rendered.minutes ?? 0), 0);
  const first = ch.sections[0];

  return (
    <DocShell open={ch}>
      <main id="main">
        <header className="d-title l-text">
          <p className="d-crumbs">Module {n}</p>
          <h1>{ch.title}</h1>
          <p className="d-lede">
            <b>{ch.question}</b> {ch.line}
          </p>
        </header>
        <div className="d-byline">
          <dl className="l-text">
            <div><dt>Status</dt><dd>{STATUS[ch.status]}</dd></div>
            <div><dt>Lessons</dt><dd>{ch.sections.length ? `${ch.sections.length} in ${plural(groupsOf(ch).length, "group")}` : "None yet"}</dd></div>
            <div><dt>Figures</dt><dd>{ch.sections.length ? `${plural(total.figures, "diagram")}, ${total.widgets} interactive` : "None yet"}</dd></div>
            {first ? (
              <div><dt>Start</dt><dd><a href={sectionHref(ch, first)}>{sectionNo(ch, first)} {first.title}</a> <span className="muted">· about {Math.max(5, Math.round(minutes / 5) * 5)} min in all</span></dd></div>
            ) : (
              <div><dt>Start</dt><dd>Not started</dd></div>
            )}
          </dl>
        </div>

        {ch.slug === "generation-decoding" && (
          <div className="l-outset" dangerouslySetInnerHTML={{ __html: FIGURES.genloop() }} />
        )}

        {ch.sections.length > 0 && (
          <section className="index-sec l-text" aria-labelledby="sections-h">
            <h2 id="sections-h" className="sec-title">Lessons</h2>
            {ch.status === "early notes" && (
              <p className="sec-intro">
                These are earlier notes on this module&rsquo;s topics. They will be rewritten as full lessons when the
                module is studied.
              </p>
            )}
            {groupsOf(ch).map((g) => (
              <div className="sec-group" key={g.id}>
                <div className="sec-group__head">
                  <h3>{g.id}</h3>
                  <p>{g.line}</p>
                </div>
                <ol className="sec-list">
                  {g.sections.map((s) => {
                    const k = sectionCounts(s.slug);
                    return (
                      <li key={s.slug}>
                        <a href={sectionHref(ch, s)}>
                          <span className="sec-list__n">{sectionNo(ch, s)}</span>
                          <span className="sec-list__t">
                            <b>{s.title}</b>
                            <span>{s.line}</span>
                          </span>
                          <span className="sec-list__k">
                            {k.figures > 0 && <span className="badge badge--fig">{plural(k.figures, "diagram")}</span>}
                            {k.widgets > 0 && <span className="badge badge--exp">{k.widgets} interactive</span>}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </section>
        )}

        {ch.status !== "complete" && (
          <section className="index-sec l-text" aria-labelledby="topics-h">
            <h2 id="topics-h" className="sec-title">{ch.sections.length ? "Still to study" : "What this module will cover"}</h2>
            <ul className="topics">
              {topicsOf(ch.line).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {ch.slug === "inference-execution" && (
          <section id="calculator" className="index-sec l-text" aria-labelledby="calc-h">
            <h2 id="calc-h" className="sec-title">KV cache calculator</h2>
            <p className="sec-intro">
              The cache grows with the context length and with every request that runs at once; the weights stay the
              same. Lesson {locate("kv-cache").no} derives the formula.
            </p>
            <figure className="figure fig-out">
              <KvCalculator />
              <figcaption>
                <b>KV cache memory for four open-weight models.</b> Per-token size is 2 × layers × KV heads × head
                width × bytes. Activations and runtime overhead are not counted.
              </figcaption>
            </figure>
          </section>
        )}

        {ch.labs && (
          <section id="labs" className="index-sec l-text" aria-labelledby="labs-h">
            <h2 id="labs-h" className="sec-title">Lab roadmap</h2>
            <p className="sec-intro">
              Twelve weeks at five to seven hours each, from one model on one GPU to a routed, monitored cluster. Move
              on when a week&rsquo;s exit criteria pass.
            </p>
            <table className="lab-table">
              <thead>
                <tr><th scope="col">Week</th><th scope="col">Topic</th><th scope="col"><span className="sr-only">Folder</span></th></tr>
              </thead>
              <tbody>
                {LABS.map((l) => (
                  <tr key={l.week}>
                    <td>{pad(l.week)}</td>
                    <td>{l.title}</td>
                    <td>
                      <a href={`${SITE.repo}/tree/main/labs/week-${pad(l.week)}`}>
                        Lab files <Arrow />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </DocShell>
  );
}
