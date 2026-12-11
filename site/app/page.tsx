// The front page: the notebook's title, the map of one prompt's whole path, then the six modules in order,
// each with the engineering question it answers. Everything here reads lib/site.ts.
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Arrow from "./components/Arrow";
import ChapterMap from "./components/ChapterMap";
import { CHAPTERS, SITE, chapterHref, chapterNo, groupsOf } from "@/lib/site";
import { chapterThumbFor, pipelineMap } from "@/lib/figures";
import { moduleTotals } from "@/lib/chapters";

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const pad = (n: number) => String(n).padStart(2, "0");
const STATUS = { complete: "Complete", "early notes": "Early notes", planned: "Planned" } as const;

export default function Home() {
  const lessons = CHAPTERS.reduce((n, ch) => n + ch.sections.length, 0);
  const complete = CHAPTERS.filter((ch) => ch.status === "complete").length;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <header className="masthead l-outset">
          <h1>{SITE.name}</h1>
          <p className="d-lede">
            A personal study notebook on AI engineering, in six modules: from how a model picks its next token, through
            what runs inside it and how it is executed, to serving it and operating it in production. Each lesson goes
            from intuition to notation, a worked example and code, with diagrams and experiments to play with.
          </p>
          <div className="d-byline">
            <dl>
              <div><dt>Modules</dt><dd>{CHAPTERS.length}, {complete} complete</dd></div>
              <div><dt>Lessons</dt><dd>{lessons}</dd></div>
              <div><dt>Start with</dt><dd><a href={chapterHref(CHAPTERS[0])}>Module 1: {CHAPTERS[0].title}</a></dd></div>
              <div><dt>Source</dt><dd><a href={SITE.repo}>GitHub</a></dd></div>
            </dl>
          </div>
        </header>

        <figure className="figure hero-fig l-outset">
          <ChapterMap svg={pipelineMap()} />
          <figcaption>
            <b>One prompt through Llama 3.1 8B, end to end.</b> Each stage links to the lesson that explains it; pick
            one to see what happens to the tensors there.
          </figcaption>
        </figure>

        <section id="contents" className="index-sec l-outset" aria-labelledby="contents-h">
          <div className="sec-head">
            <h2 id="contents-h">Modules</h2>
            <p>Each module answers one engineering question. Read them in order.</p>
          </div>
          <ol className="entries">
            {CHAPTERS.map((ch) => {
              const n = chapterNo(ch);
              const k = moduleTotals(ch.sections.map((s) => s.slug));
              const thumb = chapterThumbFor(ch.slug);
              const planned = ch.status === "planned";
              return (
                <li key={ch.slug}>
                  <a className={`entry${planned ? " entry--planned" : ""}`} href={chapterHref(ch)}>
                    <div className="entry__meta">
                      <span className="t-label">Module {pad(n)}</span>
                      <span className={`badge badge--${ch.status.replace(" ", "-")}`}>{STATUS[ch.status]}</span>
                      {ch.sections.length > 0 && <span className="badge">{plural(ch.sections.length, "lesson")}</span>}
                      {k.figures > 0 && <span className="badge badge--fig">{plural(k.figures, "diagram")}</span>}
                      {k.widgets > 0 && <span className="badge badge--exp">{k.widgets} interactive</span>}
                    </div>
                    <div className="entry__text">
                      <h4>{ch.title}</h4>
                      <p className="entry__q">{ch.question}</p>
                      <p>{ch.line}</p>
                      {groupsOf(ch).length > 0 && <p className="entry__groups">{groupsOf(ch).map((g) => g.id).join(" · ")}</p>}
                      <span className="entry__more">{planned ? "See what it will cover" : `Open module ${n}`} <Arrow /></span>
                    </div>
                    {thumb ? (
                      <span className="thumb" aria-hidden="true">
                        <span className="thumb__in" dangerouslySetInnerHTML={{ __html: thumb }} />
                      </span>
                    ) : (
                      <span className="thumb thumb--empty" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
