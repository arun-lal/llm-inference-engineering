import { SITE, href } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="l-page site-foot__in">
        <p>
          <a href={href("/")}>{SITE.name}</a>, a personal study playbook, starting with how LLMs run.
        </p>
        <p>
          Text, figures and labs on <a href={SITE.repo}>GitHub</a>. Model figures come from each model&rsquo;s public config.
        </p>
      </div>
    </footer>
  );
}
