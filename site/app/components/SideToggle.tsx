"use client";

import { useEffect, useState } from "react";

/** Below the width where the sidebar fits, a Contents button slides it in. */
export default function SideToggle() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("side-open", open);
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    // a link in the drawer, or a tap outside it, closes it
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest(".side-toggle")) return;
      if (!t.closest("#side") || t.closest("a")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);
  return (
    <button type="button" className="side-toggle" aria-controls="side" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M2 4h12M2 8h12M2 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
      Contents
    </button>
  );
}
