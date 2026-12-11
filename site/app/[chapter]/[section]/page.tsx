import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocShell from "../../components/DocShell";
import KvCalculator from "../../components/KvCalculator";
import PrefillDecode from "../../components/PrefillDecode";
import AttentionCalc from "../../components/AttentionCalc";
import PagedBlocks from "../../components/PagedBlocks";
import { EosStepper, FrequencyPenalty, MiniEngine, SamplingLottery, SoftmaxPlayground, TemperatureExplorer, TokenBudget, TopKExplorer, TopPExplorer } from "../../components/Decoding";
import TocSpy from "../../components/TocSpy";
import CodeCopy from "../../components/CodeCopy";
import { CHAPTERS, SITE, chapterHref, chapterNo, findSection, sectionHref, sectionNo } from "@/lib/site";
import { chapterBySlug, sectionCounts } from "@/lib/chapters";

export const dynamicParams = false;
export function generateStaticParams() {
  return CHAPTERS.flatMap((ch) => ch.sections.map((s) => ({ chapter: ch.slug, section: s.slug })));
}

type Params = { params: Promise<{ chapter: string; section: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { chapter, section } = await params;
  const f = findSection(chapter, section);
  if (!f) return {};
  return { title: `${sectionNo(f.ch, f.s)} ${f.s.title} · ${SITE.name}`, description: f.s.line };
}

// Interactive figures, each with its caption.
const WIDGETS: Record<string, { el: React.ReactNode; cap: React.ReactNode }> = {
  // module 1
  softmax: {
    el: <SoftmaxPlayground />,
    cap: <><b>Softmax playground.</b> Five illustrative logits; change any one and every probability moves, because they share one total.</>,
  },
  sampling: {
    el: <SamplingLottery />,
    cap: <><b>Random sampling as a weighted lottery.</b> Draw tokens and compare how often each appears with its probability.</>,
  },
  temperature: {
    el: <TemperatureExplorer />,
    cap: <><b>Temperature on fixed logits 3, 2, 1 and 0.</b> The logits never change; only how sharply softmax turns them into probabilities.</>,
  },
  topk: {
    el: <TopKExplorer />,
    cap: <><b>Top-K on six tokens.</b> Only the K most likely stay eligible, then their probabilities are renormalized to 100%.</>,
  },
  topp: {
    el: <TopPExplorer />,
    cap: <><b>Top-P on the same six tokens.</b> Tokens are added from the top until their cumulative probability reaches the threshold.</>,
  },
  frequency: {
    el: <FrequencyPenalty />,
    cap: <><b>Frequency penalty.</b> Each logit drops by the strength times the number of times its token already appeared.</>,
  },
  eos: {
    el: <EosStepper />,
    cap: <><b>Generating until the end-of-sequence token.</b> Illustrative tokenization; EOS ends the loop and is not shown.</>,
  },
  budget: {
    el: <TokenBudget />,
    cap: <><b>A hard limit on new tokens.</b> Below eight, the answer stops before the model reaches EOS.</>,
  },
  engine: {
    el: <MiniEngine />,
    cap: <><b>A mini inference engine.</b> Five tokens, illustrative logits, real decoding: penalties, temperature, Top-K, Top-P, sampling and stopping.</>,
  },
  // modules 2 to 6
  cache: {
    el: <PrefillDecode />,
    cap: <><b>Prefill, then decode, with and without a KV cache.</b> Step through the four predictions and count how many positions run each time.</>,
  },
  memory: {
    el: <KvCalculator />,
    cap: <><b>KV cache memory for four open-weight models.</b> Per-token size is 2 × layers × KV heads × head width × bytes.</>,
  },
  "attention-calc": {
    el: <AttentionCalc />,
    cap: <><b>A worked attention calculation.</b> Three fixed keys and values; turn the query to change the softmax weights and the weighted sum.</>,
  },
  paged: {
    el: <PagedBlocks />,
    cap: <><b>Allocating the cache in blocks of 16 positions.</b> Only the last block of a request can hold unused slots.</>,
  },
};

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

export default async function SectionPage({ params }: Params) {
  const { chapter, section } = await params;
  const f = findSection(chapter, section);
  const body = chapterBySlug(section);
  if (!f || !body) notFound();
  const { ch, s } = f;
  const at = ch.sections.indexOf(s);
  const prev = ch.sections[at - 1];
  const next = ch.sections[at + 1];
  const nextChapter = CHAPTERS[chapterNo(ch)];
  const k = sectionCounts(s.slug);
  const figs = [k.figures ? plural(k.figures, "diagram") : "", k.widgets ? `${k.widgets} interactive` : ""].filter(Boolean).join(", ") || "None";

  return (
    <DocShell open={ch} section={s.slug} toc={body.rendered.headings}>
      <main id="main">
        <header className="d-title l-text">
          <p className="d-crumbs">
            <a href={chapterHref(ch)}>Module {chapterNo(ch)}: {ch.title}</a> / {s.group}
          </p>
          <h1>
            <span className="d-num">{sectionNo(ch, s)}</span> {s.title}
          </h1>
          <p className="d-lede">{s.line}</p>
        </header>
        <div className="d-byline">
          <dl className="l-text">
            <div><dt>Lesson</dt><dd>{at + 1} of {ch.sections.length}</dd></div>
            <div><dt>Group</dt><dd>{s.group}</dd></div>
            <div><dt>Reading time</dt><dd>About {body.rendered.minutes} min</dd></div>
            <div><dt>Figures</dt><dd>{figs}</dd></div>
          </dl>
        </div>

        <article className="d-body l-text">
          <div className="prose">
            {body.rendered.parts.map((p, i) =>
              p.widget ? (
                WIDGETS[p.widget] ? (
                  <figure key={i} className="ch__widget">
                    {WIDGETS[p.widget].el}
                    <figcaption>{WIDGETS[p.widget].cap}</figcaption>
                  </figure>
                ) : null
              ) : (
                <div key={i} dangerouslySetInnerHTML={{ __html: p.html ?? "" }} />
              ),
            )}
          </div>
        </article>
        <TocSpy />
        <CodeCopy />
      </main>

      <nav className="d-appendix" aria-label="Previous and next">
        <div className="d-pager l-text">
          {prev ? (
            <a href={sectionHref(ch, prev)}>
              <span className="t-label">← {sectionNo(ch, prev)}</span>
              <span>{prev.title}</span>
            </a>
          ) : (
            <a href={chapterHref(ch)}>
              <span className="t-label">← Module {chapterNo(ch)}</span>
              <span>{ch.title}</span>
            </a>
          )}
          {next ? (
            <a className="is-next" href={sectionHref(ch, next)}>
              <span className="t-label">{sectionNo(ch, next)} →</span>
              <span>{next.title}</span>
            </a>
          ) : nextChapter ? (
            <a className="is-next" href={chapterHref(nextChapter)}>
              <span className="t-label">Module {chapterNo(nextChapter)} →</span>
              <span>{nextChapter.title}</span>
            </a>
          ) : (
            <a className="is-next" href={chapterHref(ch)}>
              <span className="t-label">End of module {chapterNo(ch)} →</span>
              <span>Back to its overview</span>
            </a>
          )}
        </div>
      </nav>
    </DocShell>
  );
}
