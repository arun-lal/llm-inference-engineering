import { SITE, href } from "@/lib/site";
import SideToggle from "./SideToggle";

/** A thin header: the playbook's name, the contents and the source. Pages with a sidebar get its toggle. */
export default function SiteHeader({ side = false }: { side?: boolean }) {
  return (
    <header className="site-head">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className={side ? "site-head__bar site-head__bar--wide" : "site-head__bar l-page"}>
        {side && <SideToggle />}
        <a className="brand" href={href("/")} aria-label={`${SITE.name}, home`}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <rect x="1" y="2" width="16" height="3.2" rx="1" fill="#191919" />
            <rect x="1" y="7.4" width="11" height="3.2" rx="1" fill="#f25a00" />
            <rect x="1" y="12.8" width="6.5" height="3.2" rx="1" fill="#009a82" />
          </svg>
          <span>{SITE.name}</span>
        </a>
        <nav className="site-nav" aria-label="Main">
          <a href={href("/#contents")}>Chapters</a>
          <a href={SITE.repo}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}
