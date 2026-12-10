// A chapter's overview: what the topic covers, its sections by group, and its tools (the trace, the
// calculator and, for the first chapter, the lab roadmap).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocShell from "../components/DocShell";
import Arrow from "../components/Arrow";
import ChapterMap from "../components/ChapterMap";
import KvCalculator from "../components/KvCalculator";
import { CHAPTERS, LABS, SITE, chapterNo, groupsOf, sectionHref, sectionNo } from "@/lib/site";
import { chapterCounts, chapterTotals, pipelineMap } from "@/lib/figures";
import { chapterBySlug } from "@/lib/chapters";

export const dynamicParams = false;
export function generateStaticParams() {
  return CHAPTERS.map((ch) => ({ chapter: ch.slug }));
}

type Params = { params: Promise<{ chapter: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { chapter } = await params;
  const ch = CHAPTERS.find((c) => c.slug === chapter);
  if (!ch) return {};
  return { title: `Chapter ${chapterNo(ch)}: ${ch.title} · ${SITE.name}`, description: ch.line };
}

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const pad = (n: number) => String(n).padStart(2, "0");

export default async function ChapterPage({ params }: Params) {
  const { chapter } = await params;
  const ch = CHAPTERS.find((c) => c.slug === chapter);
  if (!ch) notFound();
  const n = chapterNo(ch);
  const total = chapterTotals(ch.sections.map((s) => s.slug));
  const minutes = ch.sections.reduce((m, s) => m + (chapterBySlug(s.slug)?.rendered.minutes ?? 0), 0);
  const first = ch.sections[0];

  return (
    <DocShell open={ch}>
      <main id="main">
        <header className="d-title l-text">
          <p className="d-crumbs">Chapter {n}</p>
          <h1>{ch.title}</h1>
          <p className="d-lede">{ch.line}</p>
        </header>
        <div className="d-byline">
          <dl className="l-text">
            <div><dt>Sections</dt><dd>{ch.sections.length} in {plural(ch.groups.length, "group")}</dd></div>
            <div><dt>Figures</dt><dd>{plural(total.figures, "diagram")}, {total.widgets} interactive</dd></div>
            <div><dt>Reading time</dt><dd>About {Math.round(minutes / 5) * 5} min</dd></div>
            <div><dt>Start</dt><dd><a href={sectionHref(ch, first)}>{sectionNo(ch, first)} {first.title}</a></dd></div>
          </dl>
        </div>

        {ch.slug === "llm-inference" && (
          <figure className="figure hero-fig l-outset">
            <ChapterMap svg={pipelineMap()} />
            <figcaption>
              <b>The map of this chapter: one prompt through Llama 3.1 8B.</b> Each stage is a section; pick one to
              see what happens to the tensors there.
            </figcaption>
          </figure>
        )}

        <section className="index-sec l-text" aria-labelledby="sections-h">
          <h2 id="sections-h" className="sec-title">Sections</h2>
          {groupsOf(ch).map((g) => (
            <div className="sec-group" key={g.id}>
              <div className="sec-group__head">
                <h3>{g.id}</h3>
                <p>{g.line}</p>
              </div>
              <ol className="sec-list">
                {g.sections.map((s) => {
                  const k = chapterCounts(s.slug);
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

        {ch.slug === "llm-inference" && (
          <section id="calculator" className="index-sec l-text" aria-labelledby="calc-h">
            <h2 id="calc-h" className="sec-title">KV cache calculator</h2>
            <p className="sec-intro">
              The cache grows with the context length and with every request that runs at once; the weights stay the
              same. Section 1.4 derives the formula.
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
