"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ProjectPlace } from "@/data/projects";
import { withBasePath } from "@/lib/asset";

const GAP = 6;
const mod = (a: number, b: number) => ((a % b) + b) % b;

/**
 * A looping strip of tall windows, one per place, with one open at a time. Hover or tap opens a
 * window; dragging, swiping, the arrows and the arrow keys travel along the strip.
 *
 * The strip is laid out by hand because a browser scroller cannot loop. `scroll` says how far along
 * the circle we are, and `weight` (0-1) how open each window is. Both glide to their goals, and the
 * weights always add up to 1, so the circle keeps its length while one window closes and another opens.
 *
 * For speed, every picture stays at its full size all the time. A narrow window is the same picture with
 * its sides clipped off, so a frame only moves and clips; it never lays out or resizes 30 pictures.
 */
export function PlaceWindows({ places }: { places: ProjectPlace[] }) {
  const n = places.length;
  const [open, setOpen] = useState(() => Math.max(0, places.findIndex((place) => place.opensFirst)));
  const strip = useRef<HTMLUListElement>(null);
  const sim = useRef({ open, scroll: 0, goal: 0, weight: places.map((_, i) => +(i === open)), frame: 0, last: 0 });
  const drag = useRef<{ x: number; scroll: number; trail: [number, number][] } | null>(null);
  const dragged = useRef(false);

  const measured = useRef<{ view: number; wide: number; narrow: number; loop: number; edge: number; round: number } | null>(null);

  /** The sizes, measured once and again when the strip changes size: reading them every frame is slow. */
  const size = useCallback(() => {
    if (measured.current) return measured.current;
    const el = strip.current!;
    const wide = (el.clientHeight * 37) / 60; // the pictures are 37:60, so an open window shows all of it
    const narrow = el.clientWidth < 480 ? 36 : 58;
    const loop = (n - 1) * (narrow + GAP) + wide + GAP;
    const round = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    return (measured.current = { view: el.clientWidth, wide, narrow, loop, edge: (loop - el.clientWidth) / 2, round });
  }, [n]);

  /** Left edge of window i once everything has settled at `scroll`, with window `o` open. */
  const settled = useCallback(
    (i: number, o: number, scroll: number) => {
      const s = size();
      return mod(i * (s.narrow + GAP) + (i > o ? s.wide - s.narrow : 0) - scroll + s.edge, s.loop) - s.edge;
    },
    [size]
  );

  const draw = useCallback(() => {
    const s = size();
    let x = -sim.current.scroll;
    Array.from(strip.current!.children).forEach((child, i) => {
      const width = s.narrow + (s.wide - s.narrow) * sim.current.weight[i];
      const li = child as HTMLElement;
      const at = mod(x + s.edge, s.loop) - s.edge;
      const left = ((s.wide - width) * (places[i].focus ?? 50)) / 100; // how much is clipped off on the left
      li.style.transform = `translate3d(${at - left}px, 0, 0)`;
      li.style.clipPath = `inset(0 ${s.wide - width - left}px 0 ${left}px round ${s.round}px)`;
      x += width + GAP;
    });
  }, [places, size]);

  const glide = useCallback(() => {
    const m = sim.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now: number) => {
      const k = calm ? 1 : 1 - Math.exp(-Math.min(0.05, (now - m.last) / 1000) * 11);
      m.last = now;
      let busy = false;
      if (!drag.current) m.scroll += (m.goal - m.scroll) * k;
      if (Math.abs(m.goal - m.scroll) > 0.3) busy = true;
      else m.scroll = m.goal;
      m.weight = m.weight.map((w, i) => {
        const to = +(i === m.open);
        const next = w + (to - w) * k;
        if (Math.abs(to - next) < 0.001) return to;
        busy = true;
        return next;
      });
      draw();
      m.frame = busy ? requestAnimationFrame(tick) : 0;
    };
    if (m.frame) return;
    m.last = performance.now();
    m.frame = requestAnimationFrame(tick);
  }, [draw]);

  /** Opens window i: in the middle of the strip, or where it is, moved only as far as needed to fit. */
  const show = useCallback(
    (i: number, centre: boolean) => {
      const m = sim.current;
      const s = size();
      const left = settled(i, i, m.goal);
      if (centre) m.goal += left - (s.view - s.wide) / 2;
      else m.goal += Math.min(0, left) + Math.max(0, left - (s.view - s.wide));
      m.open = i;
      setOpen(i);
      glide();
    },
    [glide, settled, size]
  );

  /** After a drag or a swipe, opens the window closest to the middle. */
  const land = useCallback(() => {
    const m = sim.current;
    const s = size();
    let best = 0;
    let least = Infinity;
    for (let i = 0; i < n; i++) {
      const width = i === m.open ? s.wide : s.narrow;
      const off = Math.abs(settled(i, m.open, m.goal) + width / 2 - s.view / 2);
      if (off < least) [least, best] = [off, i];
    }
    show(best, true);
  }, [n, settled, show, size]);

  useLayoutEffect(() => {
    const el = strip.current!;
    const m = sim.current;
    const resize = new ResizeObserver(() => {
      measured.current = null;
      const s = size();
      for (const li of el.children) (li as HTMLElement).style.width = `${s.wide}px`;
      m.goal += settled(m.open, m.open, m.goal) - (s.view - s.wide) / 2;
      m.scroll = m.goal;
      draw();
    });
    resize.observe(el);
    let rest = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // otherwise a sideways trackpad swipe goes back a page
      m.goal += e.deltaX;
      glide();
      window.clearTimeout(rest);
      rest = window.setTimeout(land, 140);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      resize.disconnect();
      el.removeEventListener("wheel", wheel);
      window.clearTimeout(rest);
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [draw, glide, land, settled, size]);

  const indexOf = (target: EventTarget | null) =>
    Number((target as HTMLElement | null)?.closest<HTMLElement>("[data-place]")?.dataset.place ?? -1);

  const drop = () => {
    const from = drag.current;
    drag.current = null;
    if (!from || !dragged.current) return;
    const [t0, x0] = from.trail[0];
    const [t1, x1] = from.trail[from.trail.length - 1];
    const speed = performance.now() - t1 < 70 ? (x1 - x0) / Math.max(1, t1 - t0) : 0;
    sim.current.goal = sim.current.scroll - speed * 320;
    land();
  };

  return (
    <>
      <ul
        ref={strip}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragged.current = false;
          drag.current = { x: e.clientX, scroll: sim.current.scroll, trail: [[performance.now(), e.clientX]] };
        }}
        onPointerMove={(e) => {
          const from = drag.current;
          if (!from) {
            const i = indexOf(e.target);
            if (e.pointerType === "mouse" && i >= 0 && i !== sim.current.open) show(i, false);
            return;
          }
          if (!dragged.current && Math.abs(e.clientX - from.x) < 6) return;
          if (!dragged.current) e.currentTarget.setPointerCapture(e.pointerId);
          dragged.current = true;
          from.trail.push([performance.now(), e.clientX]);
          while (from.trail.length > 2 && performance.now() - from.trail[0][0] > 90) from.trail.shift();
          sim.current.scroll = sim.current.goal = from.scroll - (e.clientX - from.x);
          draw();
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
        onPointerLeave={drop}
        onKeyDown={(e) => {
          const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
          if (!step) return;
          e.preventDefault();
          const next = mod(sim.current.open + step, n);
          show(next, true);
          strip.current?.querySelector<HTMLElement>(`[data-place="${next}"]`)?.focus({ preventScroll: true });
        }}
        className="relative mt-3 h-[clamp(20rem,58vw,27.5rem)] cursor-grab touch-pan-y select-none overflow-clip rounded-xl active:cursor-grabbing sm:rounded-2xl"
      >
        {places.map((place, i) => (
          <li key={place.src} className="absolute left-0 top-0 h-full will-change-transform">
            <button
              type="button"
              data-place={i}
              aria-label={`${place.name}, ${place.note}`}
              aria-pressed={open === i}
              tabIndex={open === i ? 0 : -1}
              onClick={() => {
                if (!dragged.current) show(i, true);
              }}
              className="relative block h-full w-full cursor-[inherit] overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:rounded-2xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(place.src)}
                alt=""
                draggable={false}
                loading="lazy"
                decoding="async"
                fetchPriority="low" // the walkthrough pictures above come first
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute inset-x-0 bottom-0 whitespace-nowrap bg-linear-to-t from-black/80 to-transparent px-3.5 pb-3 pt-12 text-left text-white transition-opacity duration-300 motion-reduce:transition-none ${open === i ? "opacity-100 delay-100" : "opacity-0"}`}
              >
                <span className="block text-base font-semibold sm:text-lg">{place.name}</span>
                <span className="block text-xs sm:text-sm">{place.note}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm text-on-surface-variant">Drag sideways or use the arrows to travel through them all.</p>
        <div className="flex shrink-0 gap-2">
          {([[-1, "Previous chapter", "M15 5l-7 7 7 7"], [1, "Next chapter", "M9 5l7 7-7 7"]] as const).map(([step, label, path]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => show(mod(sim.current.open + step, n), true)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-outline-variant bg-surface-container text-on-surface transition-colors hover:bg-primary-container hover:text-on-primary-container"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 fill-none stroke-current stroke-[2.4] [stroke-linecap:round] [stroke-linejoin:round]">
                <path d={path} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
