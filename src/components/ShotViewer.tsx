"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { ProjectGalleryItem } from "@/data/projects";
import { withBasePath } from "@/lib/asset";
import { CloseIcon, ZoomIcon } from "@/components/Icon";

/**
 * One walkthrough picture, enlarged with its text below. A native modal <dialog>
 * sits above the project pop-up, keeps keyboard focus inside, closes on Escape,
 * and hands focus back to the picture that opened it.
 *
 * Click a spot to zoom in on it, drag (or use the arrow keys) to look around, click
 * again to zoom out. Zooming is a CSS scale around `origin`, the point of the picture,
 * in percent, that stays still. Moving that point pans, and 0-100 keeps the edges in view.
 */
const clamp = (n: number) => Math.min(100, Math.max(0, n));
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-15, 0],
  ArrowRight: [15, 0],
  ArrowUp: [0, -15],
  ArrowDown: [0, 15],
};

export function ShotViewer({ shot, onClose }: { shot: ProjectGalleryItem; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [scale, setScale] = useState(1);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const zoomed = scale > 1;

  const toggleZoom = (x = 50, y = 50) => {
    if (zoomed) return setScale(1);
    setOrigin({ x: clamp(x), y: clamp(y) });
    setScale(window.innerWidth < 640 ? 3 : 2);
  };
  const pan = (dx: number, dy: number) =>
    setOrigin((o) => ({ x: clamp(o.x + dx), y: clamp(o.y + dy) }));

  // Layout effect: close() must run before the element is removed, or focus is not handed back.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={shot.title ?? shot.caption}
      onCancel={onClose}
      onPointerDownCapture={() => {
        dragged.current = false;
      }}
      onKeyDown={(e) => {
        const step = ARROWS[e.key];
        if (!zoomed || !step) return;
        e.preventDefault();
        pan(...step);
      }}
      onClick={(e) => {
        // The click that ends a drag must neither zoom out nor close.
        if (dragged.current) return;
        if (!(e.target as HTMLElement).closest("figure")) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex min-h-full items-center justify-center px-4 pb-6 pt-16">
        <div className="relative max-w-full motion-safe:animate-[modalIn_200ms_ease-out]">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close enlarged picture"
            className="absolute -top-12 right-0 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-surface-container-highest text-on-surface transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:bg-primary-container focus-visible:text-on-primary-container"
          >
            <CloseIcon />
          </button>
          <figure
            className="flex max-h-[calc(100dvh-5.5rem)] min-w-[min(calc(100vw-2rem),26rem)] flex-col overflow-x-hidden overflow-y-auto rounded-(--radius-md3-lg) border border-outline-variant bg-surface-container shadow-(--shadow-elev-3)"
          >
            {/* The frame clips the zoomed picture, so the card never changes. will-change here and on the
                text keeps both on their own layers; otherwise the browser redraws the text mid-zoom. */}
            <div className="flex min-h-40 flex-col overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(shot.src)}
                alt={shot.alt ?? shot.caption}
                draggable={false}
                style={{ transform: `scale(${scale})`, transformOrigin: `${origin.x}% ${origin.y}%` }}
                onClick={(e) => {
                  if (dragged.current) return;
                  const box = e.currentTarget.getBoundingClientRect();
                  toggleZoom(
                    ((e.clientX - box.left) / box.width) * 100,
                    ((e.clientY - box.top) / box.height) * 100
                  );
                }}
                onPointerDown={(e) => {
                  if (!zoomed) return;
                  drag.current = { x: e.clientX, y: e.clientY };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const from = drag.current;
                  if (!from) return;
                  const dx = e.clientX - from.x;
                  const dy = e.clientY - from.y;
                  if (!dragged.current && Math.hypot(dx, dy) < 6) return;
                  dragged.current = true;
                  drag.current = { x: e.clientX, y: e.clientY };
                  const img = e.currentTarget;
                  pan(
                    (-dx / (img.offsetWidth * (scale - 1))) * 100,
                    (-dy / (img.offsetHeight * (scale - 1))) * 100
                  );
                }}
                onPointerUp={() => {
                  drag.current = null;
                }}
                onPointerCancel={() => {
                  drag.current = null;
                }}
                className={`mx-auto block h-auto max-h-[calc(100dvh-13rem)] min-h-40 w-auto max-w-full select-none object-contain transition-transform will-change-transform duration-200 motion-reduce:transition-none ${zoomed ? "cursor-zoom-out touch-none active:cursor-grabbing" : "cursor-zoom-in"}`}
              />
            </div>
            {/* w-0 + min-w-full: the text wraps to the picture's width instead of stretching the card.
                shrink-0: a tall picture gives up height so the text stays on screen. */}
            <figcaption className="relative z-10 flex w-0 min-w-full shrink-0 gap-3 bg-surface-container px-4 py-3 text-sm leading-relaxed text-on-surface-variant will-change-transform md:px-6 md:py-4 md:text-base">
              <div className="flex-1">
                {shot.title && <p className="mb-1 font-semibold text-on-surface">{shot.title}</p>}
                <p>{shot.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleZoom()}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="-mr-2 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-on-surface transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:bg-primary-container focus-visible:text-on-primary-container"
              >
                <ZoomIcon out={zoomed} className="h-5 w-5" />
              </button>
            </figcaption>
          </figure>
        </div>
      </div>
    </dialog>
  );
}
