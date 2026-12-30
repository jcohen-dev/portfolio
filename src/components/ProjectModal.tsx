"use client";

import { useEffect, useRef, useState } from "react";
import type { Project, ProjectGalleryItem } from "@/data/projects";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Chip } from "@/components/Chip";
import { PlaceWindows } from "@/components/PlaceWindows";
import { ShotViewer } from "@/components/ShotViewer";
import { withBasePath } from "@/lib/asset";
import {
  CloseIcon,
  ExpandIcon,
  ExternalLinkIcon,
  FigmaIcon,
  GithubIcon,
  ArrowUpRightIcon,
} from "@/components/Icon";

const LINK_META: Record<
  NonNullable<Project["links"]>[number]["kind"],
  { label: string; Icon: (p: React.SVGProps<SVGSVGElement>) => React.JSX.Element }
> = {
  github: { label: "GitHub", Icon: GithubIcon },
  figma: { label: "Figma", Icon: FigmaIcon },
  demo: { label: "Live demo", Icon: ExternalLinkIcon },
  case_study: { label: "Case study", Icon: ArrowUpRightIcon },
  other: { label: "Open", Icon: ExternalLinkIcon },
};

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [enlarged, setEnlarged] = useState<ProjectGalleryItem | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocus.current = (document.activeElement as HTMLElement) ?? null;

    const onKey = (e: KeyboardEvent) => {
      // With a picture enlarged, Escape closes only that picture.
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    // Focus the close button after the dialog mounts
    const t = window.setTimeout(() => closeRef.current?.focus(), 30);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      document.body.style.overflow = "";
      previousFocus.current?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  const phones = project.galleryLayout === "phones";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        // No blur here: the browser would blur the whole page again on every frame that moves in the card.
        className="absolute inset-0 cursor-default bg-black/65"
      />

      <div
        className="relative m-0 w-full max-w-3xl animate-[modalIn_240ms_ease-out] overflow-hidden rounded-t-(--radius-md3-xl) border border-outline-variant bg-surface shadow-(--shadow-elev-3) sm:m-4 sm:rounded-(--radius-md3-xl)"
      >
        <div className="max-h-[92vh] overflow-y-auto">
        <div className="relative">
          {project.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={withBasePath(project.image)}
              alt={`${project.title} screenshot`}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : project.gallery && project.gallery.length > 0 ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={withBasePath(project.gallery[0].src)}
              alt={project.gallery[0].alt ?? `${project.title} screenshot`}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <PlaceholderImage
              label={project.title}
              text={project.placeholder?.text}
              hueA={project.placeholder?.hueA}
              hueB={project.placeholder?.hueB}
              gradient={project.placeholder?.gradient}
              textSizeClass={project.placeholder?.textSizeClass}
              className="aspect-[16/9] rounded-none border-b border-outline-variant"
            />
          )}
          {project.status && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-surface-container-highest/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface backdrop-blur">
              <span aria-hidden className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-live" />
              {project.status === "live" ? "Live" : "In Progress"}
            </span>
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-surface-container-highest/95 text-on-surface backdrop-blur transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:bg-primary-container focus-visible:text-on-primary-container"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-6 p-6 md:p-8">
          <header className="flex flex-col gap-2">
            {project.kind && (
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {project.kind}
                {project.year && ` · ${project.year}`}
              </span>
            )}
            <h2 id="project-modal-title" className="text-2xl font-semibold tracking-tight text-on-surface md:text-3xl">
              {project.title}
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant">{project.summary}</p>
          </header>

          <Detail label="What it does" body={project.what_it_does} />
          <Detail label="My role" body={project.role_detail ?? project.role} boldFirst />

          {project.gallery && project.gallery.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                Walkthrough
              </p>
              <ul className={`mt-3 grid ${phones ? "grid-cols-2 gap-3 sm:gap-4" : "gap-6"}`}>
                {project.gallery.map((shot) => (
                  <li
                    key={shot.src}
                    className={`group relative overflow-hidden rounded-(--radius-md3-lg) border border-outline-variant bg-surface-container transition hover:border-primary/50 hover:shadow-(--shadow-elev-2) ${phones ? "sm:flex" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => setEnlarged(shot)}
                      aria-label={`Enlarge picture: ${shot.title ?? shot.caption}`}
                      className="absolute inset-0 z-10 cursor-zoom-in rounded-(--radius-md3-lg) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(shot.src)}
                      fetchPriority="high"
                      alt={shot.alt ?? shot.caption}
                      className={phones ? "block w-full sm:w-[45%] sm:shrink-0 sm:self-start" : "block w-full"}
                    />
                    <div className={`flex gap-3 text-on-surface-variant ${phones ? "px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm sm:leading-relaxed" : "px-4 py-3 text-sm leading-relaxed md:px-5 md:py-4"}`}>
                      <div className="flex-1">
                        {shot.title && (
                          <p className="font-semibold text-on-surface sm:mb-1">{shot.title}</p>
                        )}
                        {/* Narrow phone screens show the title only; the text appears when enlarged. */}
                        <p className={phones ? "hidden sm:block" : undefined}>{shot.caption}</p>
                      </div>
                      <ExpandIcon className={`mt-0.5 h-5 w-5 shrink-0 transition-colors group-hover:text-primary ${phones ? "hidden sm:block" : ""}`} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.places && project.places.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                Chapters
              </p>
              <PlaceWindows places={project.places} />
            </div>
          )}

          {project.outcomes && project.outcomes.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                Outcomes
              </p>
              <ul className="mt-2 space-y-1.5">
                {project.outcomes.map((o, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-on-surface">
                    <span aria-hidden className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
              Tools used
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>

          {project.links && project.links.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                Links
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.links.map((link) => {
                  const meta = LINK_META[link.kind];
                  return (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container px-4 py-2 text-sm font-medium text-on-surface transition-colors hover:bg-surface-container-high"
                    >
                      <meta.Icon className="h-4 w-4" />
                      {link.label ?? meta.label}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        </div>
      </div>

      {enlarged && <ShotViewer shot={enlarged} onClose={() => setEnlarged(null)} />}

      <style>{`@keyframes modalIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}

function Detail({
  label,
  body,
  boldFirst = false,
}: {
  label: string;
  body: string;
  boldFirst?: boolean;
}) {
  const paragraphs = body.split(/\n\n+/);
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
        {label}
      </p>
      <div className="mt-2 space-y-3">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className={
              boldFirst && i === 0
                ? "text-sm font-semibold text-on-surface md:text-base"
                : "text-sm leading-relaxed text-on-surface md:text-base"
            }
          >
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
