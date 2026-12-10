import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Sidebar from "./Sidebar";
import type { Chapter } from "@/lib/site";
import type { Heading } from "@/lib/chapters";

/** A chapter or section page: the playbook tree on the left, the reading column beside it. */
export default function DocShell({ open, section, toc, children }: { open: Chapter; section?: string; toc?: Heading[]; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader side />
      <div className="doc">
        <Sidebar open={open} section={section} toc={toc} />
        <div className="doc__main">
          {children}
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
