// The front page: the playbook's title, then one row per chapter (a topic). Chapter 1 is the basics;
// each new topic adds a row here from lib/site.ts, with nothing else to change.
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Arrow from "./components/Arrow";
import { CHAPTERS, SITE, chapterHref, chapterNo, groupsOf } from "@/lib/site";
import { chapterThumbFor, chapterTotals } from "@/lib/figures";

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const sections = CHAPTERS.reduce((n, ch) => n + ch.sections.length, 0);
  return (
    <>
      <SiteHeader />
      <main id="main">
        <header className="masthead l-outset">
          <h1>{SITE.name}</h1>
          <p className="d-lede">
            A personal study playbook on building with AI models. It starts from the basics, how a large language model
            turns a prompt into the next token and how that is served, and grows a chapter at a time. Every step has a
            block diagram, and some figures you can play with.
          </p>
          <div className="d-byline">
            <dl>
              <div><dt>Chapters</dt><dd>{CHAPTERS.length} so far</dd></div>
              <div><dt>Sections</dt><dd>{sections}</dd></div>
              <div><dt>Started with</dt><dd>LLM inference</dd></div>
              <div><dt>Source</dt><dd><a href={SITE.repo}>GitHub</a></dd></div>
            </dl>
          </div>
        </header>

        <section id="contents" className="index-sec l-outset" aria-labelledby="contents-h">
          <div className="sec-head">
            <h2 id="contents-h">Chapters</h2>
            <p>Each chapter is one topic, read in order.</p>
          </div>
          <ol className="entries">
            {CHAPTERS.map((ch) => {
              const n = chapterNo(ch);
              const k = chapterTotals(ch.sections.map((s) => s.slug));
              const thumb = chapterThumbFor(ch.slug);
              return (
                <li key={ch.slug}>
                  <a className="entry" href={chapterHref(ch)}>
                    <div className="entry__meta">
                      <span className="t-label">Chapter {pad(n)}</span>
                      <span className="badge">{plural(ch.sections.length, "section")}</span>
                      {k.figures > 0 && <span className="badge badge--fig">{plural(k.figures, "diagram")}</span>}
                      {k.widgets > 0 && <span className="badge badge--exp">{k.widgets} interactive</span>}
                    </div>
                    <div className="entry__text">
                      <h4>{ch.title}</h4>
                      <p>{ch.line}</p>
                      <p className="entry__groups">{groupsOf(ch).map((g) => g.id).join(" · ")}</p>
                      <span className="entry__more">Open chapter {n} <Arrow /></span>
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
            <li className="entry entry--next" aria-label="More chapters to come">
              <div className="entry__meta">
                <span className="t-label">Chapter {pad(CHAPTERS.length + 1)}</span>
              </div>
              <div className="entry__text">
                <p>The next topic is added here as the study goes on.</p>
              </div>
            </li>
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
