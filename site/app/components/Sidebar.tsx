import { CHAPTERS, SITE, chapterHref, chapterNo, groupsOf, href, sectionHref, sectionNo, type Chapter } from "@/lib/site";
import type { Heading } from "@/lib/chapters";

/**
 * The notebook as a tree: every module is one line, and only the open module shows its groups and
 * lessons; the lesson you are reading also lists its own headings. So it stays short as modules grow.
 */
export default function Sidebar({ open, section, toc = [] }: { open: Chapter; section?: string; toc?: Heading[] }) {
  return (
    <aside className="side" id="side" aria-label="Notebook contents">
      <a className="side__home" href={href("/")}>{SITE.name}</a>
      <ol className="side__chapters">
        {CHAPTERS.map((ch) => {
          const isOpen = ch === open;
          return (
            <li key={ch.slug} className={[isOpen && "is-open", ch.status === "planned" && "is-planned"].filter(Boolean).join(" ") || undefined}>
              <a className="side__ch" href={chapterHref(ch)} aria-current={isOpen && !section ? "page" : undefined}>
                <span className="side__n">{chapterNo(ch)}</span>
                <span>{ch.short}</span>
              </a>
              {isOpen &&
                groupsOf(ch).map((g) => (
                  <div className="side__group" key={g.id}>
                    <p className="side__g">{g.id}</p>
                    <ol>
                      {g.sections.map((s) => {
                        const here = s.slug === section;
                        return (
                          <li key={s.slug}>
                            <a className="side__s" href={sectionHref(ch, s)} aria-current={here ? "page" : undefined}>
                              <span className="side__n">{sectionNo(ch, s)}</span>
                              <span>{s.title}</span>
                            </a>
                            {here && toc.length > 1 && (
                              <ol className="side__toc">
                                {toc.map((h) => (
                                  <li key={h.id} className={h.level === 3 ? "is-sub" : undefined}>
                                    <a href={`#${h.id}`}>{h.text}</a>
                                  </li>
                                ))}
                              </ol>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
            </li>
          );
        })}
      </ol>
      <p className="side__more">Lessons are added to each module as the study goes on.</p>
    </aside>
  );
}
