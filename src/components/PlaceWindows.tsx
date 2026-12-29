"use client";

import { useState } from "react";
import type { ProjectPlace } from "@/data/projects";
import { withBasePath } from "@/lib/asset";

/**
 * A row of tall windows, one per place, with one open at a time. Hover, tap, tab to it,
 * or slide a finger across the row to open the next. `focus` is the part of the picture
 * (0-100, left to right) that stays in view while a window is narrow.
 */
export function PlaceWindows({ places }: { places: ProjectPlace[] }) {
  const [open, setOpen] = useState(Math.floor(places.length / 2));

  return (
    <ul
      className="mt-3 flex h-[clamp(20rem,58vw,27.5rem)] touch-pan-y gap-1 sm:gap-1.5"
      onPointerMove={(e) => {
        // A finger keeps sending events to the window it started on, so look up what is under it.
        const under = document.elementFromPoint(e.clientX, e.clientY);
        const index = under?.closest<HTMLElement>("[data-place]")?.dataset.place;
        if (index !== undefined) setOpen(Number(index));
      }}
    >
      {places.map((place, i) => (
        <li
          key={place.src}
          className={`min-w-0 basis-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${open === i ? "grow-[8] sm:grow-[6]" : "grow"}`}
        >
          <button
            type="button"
            data-place={i}
            aria-label={`${place.name}, ${place.note}`}
            aria-pressed={open === i}
            onClick={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            style={{
              backgroundImage: `url(${withBasePath(place.src)})`,
              backgroundPosition: `${place.focus ?? 50}% 100%`,
            }}
            className="relative block h-full w-full cursor-pointer overflow-hidden rounded-xl bg-cover bg-no-repeat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:rounded-2xl"
          >
            <span
              className={`absolute inset-x-0 bottom-0 whitespace-nowrap bg-linear-to-t from-black/75 to-transparent px-3.5 pb-3 pt-12 text-left text-white transition-opacity duration-300 motion-reduce:transition-none ${open === i ? "opacity-100 delay-150" : "opacity-0"}`}
            >
              <span className="block text-base font-semibold sm:text-lg">{place.name}</span>
              <span className="block text-sm">{place.note}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
