"use client";

import * as React from "react";
import {
  X,
  ExternalLink,
  Youtube,
  Store,
  ShoppingBag,
  Globe,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PROJECTS, type Project } from "@/lib/portfolio-data";

const kindMeta: Record<Project["kind"], { icon: React.ReactNode; label: string }> = {
  site: { icon: <Globe size={14} />, label: "Website" },
  store: { icon: <Store size={14} />, label: "Store" },
  marketplace: { icon: <ShoppingBag size={14} />, label: "Marketplace" },
  video: { icon: <Youtube size={14} />, label: "Video" },
};

/** Extract a YouTube video ID from common URL forms (youtu.be/ID, watch?v=ID). */
function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

type OpenState = { project: Project } | null;

// Module-level handler lets project cards open the modal.
let openFn: ((p: Project) => void) | null = null;
export function openProjectModal(p: Project) {
  openFn?.(p);
}

export function ProjectModal() {
  const [state, setState] = React.useState<OpenState>(null);

  const open = React.useCallback((p: Project) => setState({ project: p }), []);
  const close = React.useCallback(() => {
    setState(null);
  }, []);

  // Register the open handler for project cards.
  React.useEffect(() => {
    openFn = open;
    return () => {
      openFn = null;
    };
  }, [open]);

  // ESC to close + lock body scroll while open. Arrow keys navigate prev/next.
  const goRelative = React.useCallback(
    (delta: number) => {
      setState((cur) => {
        if (!cur) return cur;
        const idx = PROJECTS.findIndex((p) => p.id === cur.project.id);
        if (idx < 0) return cur;
        const next = PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length];
        return { project: next };
      });
    },
    [],
  );

  React.useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") {
        e.preventDefault();
        goRelative(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goRelative(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [state, close, goRelative]);

  const project = state?.project;
  const ytId = project ? youtubeId(project.url) : null;
  const currentIndex = project
    ? PROJECTS.findIndex((p) => p.id === project.id)
    : -1;

  return project ? (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-foreground/35 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-background shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{project.category} project</p>
                <h2 id="project-modal-title" className="truncate text-lg font-semibold text-foreground">
                  {project.title}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => goRelative(-1)}
                  aria-label="Previous project"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft size={17} />
                </button>
                <span className="text-xs text-muted-foreground">
                  {currentIndex + 1}/{PROJECTS.length}
                </span>
                <button
                  onClick={() => goRelative(1)}
                  aria-label="Next project"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight size={17} />
                </button>
                <button
                  onClick={close}
                  aria-label="Close detail"
                  className="ml-1 grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {ytId ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`}
                    title={`${project.title} — YouTube embed`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div
                  className="flex aspect-video w-full items-center justify-center rounded-lg bg-secondary"
                >
                  <div className="text-5xl font-semibold tracking-tight text-primary" aria-hidden="true">
                    {project.initials}
                  </div>
                </div>
              )}

              {/* Heading + meta */}
              <div className="mt-4 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    {kindMeta[project.kind].icon}
                    {kindMeta[project.kind].label}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Details list (if any) */}
              {project.details && project.details.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {project.details.map((d, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* URL + open button */}
              <div className="mt-5 border-t border-border pt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">Project link</span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Visit project <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>

          </section>
        </div>
  ) : null;
}
