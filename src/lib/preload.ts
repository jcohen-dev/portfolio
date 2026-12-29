"use client";

import { useEffect } from "react";
import { projects } from "@/data/projects";
import { withBasePath } from "@/lib/asset";

/**
 * Fetches the project covers and the pictures inside each card in the background once the page itself has
 * loaded, so a card opens with its pictures already there. One at a time, in the order of the
 * cards, and not at all when the visitor asked their browser to save data.
 */
export function usePreloadProjectImages() {
  useEffect(() => {
    let stopped = false;
    const run = async () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (connection?.saveData) return;
      const shown = projects.filter((p) => p.published !== false);
      const covers = shown.flatMap((p) => (p.image ? [p.image] : []));
      const inside = shown.flatMap((p) => [...(p.gallery ?? []), ...(p.places ?? [])].map((picture) => picture.src));
      for (const src of [...covers, ...inside]) {
        if (stopped) return;
        await new Promise((done) => {
          const img = new Image();
          img.onload = img.onerror = done;
          img.src = withBasePath(src);
        });
      }
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    return () => {
      stopped = true;
      window.removeEventListener("load", run);
    };
  }, []);
}
