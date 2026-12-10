"use client";

import { useEffect } from "react";

/** Wires every code block's Copy button: copies the code and says so for a moment. */
export default function CodeCopy() {
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".code__copy");
      if (!btn) return;
      const el = btn.closest(".code")?.querySelector("code");
      const code = el?.textContent ?? "";
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = "Copied";
      } catch {
        // no clipboard access: select the code so Ctrl+C works
        if (el) getSelection()?.selectAllChildren(el);
        btn.textContent = "Selected";
      }
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
