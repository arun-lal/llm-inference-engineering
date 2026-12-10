"use client";

import { useEffect } from "react";

/** Marks the contents link of the heading the reader is in (wide screens show the contents in the margin). */
export default function TocSpy() {
  useEffect(() => {
    const links = new Map<string, HTMLAnchorElement>();
    document.querySelectorAll<HTMLAnchorElement>(".side__toc a[href^='#']").forEach((a) => links.set(a.hash.slice(1), a));
    const heads = [...links.keys()].map((id) => document.getElementById(id)).filter((h): h is HTMLElement => !!h);
    if (!heads.length) return;
    let current: HTMLAnchorElement | undefined;
    const update = () => {
      const y = 120;
      let here = heads[0];
      for (const h of heads) if (h.getBoundingClientRect().top <= y) here = h;
      const a = links.get(here.id);
      if (a !== current) {
        current?.classList.remove("is-here");
        a?.classList.add("is-here");
        current = a;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}
