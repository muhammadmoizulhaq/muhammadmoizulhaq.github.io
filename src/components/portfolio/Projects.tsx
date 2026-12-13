"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Youtube,
  ShoppingBag,
  Store,
  Globe,
  Info,
  Filter,
  X,
  Search,
} from "lucide-react";
import { SectionTitle } from "./About";
import { PROJECTS, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { openProjectModal } from "./ProjectModal";
import { unlock } from "@/lib/achievements";

const kindMeta: Record<Project["kind"], { icon: React.ReactNode; label: string }> = {
  site: { icon: <Globe size={12} />, label: "WEBSITE" },
  store: { icon: <Store size={12} />, label: "STEAM" },
  marketplace: { icon: <ShoppingBag size={12} />, label: "MARKET" },
  video: { icon: <Youtube size={12} />, label: "VIDEO" },
};

export function Projects() {
  const [activeTag, setActiveTag] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState("");
  // Collect all unique tags across projects, sorted by frequency (most common first).
  const allTags = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PROJECTS) {
      for (const t of p.tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([t]) => t);
  }, []);

  const visible = React.useMemo(() => {
    let list = PROJECTS;
    if (activeTag) list = list.filter((p) => p.tags.includes(activeTag));
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [activeTag, query]);

  const setTag = (t: string | null) => {
    setActiveTag(t);
  };

  const hasFilter = activeTag !== null || query.trim().length > 0;
  const clearAll = () => {
    setActiveTag(null);
    setQuery("");
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle index="03" title="PROJECTS" accent="magenta" />
      <p className="mb-6 max-w-3xl font-retro text-base text-muted-foreground">
        A selection of gameplay, multiplayer, and immersive projects. Search by technology or explore the project details.
      </p>

      {/* Search box — full-text search across title/description/tags/category */}
      <div className="mb-3 flex items-center gap-2 border border-[color-mix(in_oklch,var(--neon-amber)_30%,transparent)] bg-[color-mix(in_oklch,var(--neon-amber)_5%,transparent)] px-3 py-2">
        <Search size={13} className="shrink-0 text-[var(--neon-amber)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search projects by name, tag, or keyword…"
          aria-label="Search projects"
          className="min-w-0 flex-1 bg-transparent font-retro text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="grid h-5 w-5 shrink-0 place-items-center text-muted-foreground transition-colors hover:text-[var(--neon-amber)]"
          >
            <X size={12} />
          </button>
        )}
        <kbd className="hidden shrink-0 border border-[color-mix(in_oklch,var(--ring)_25%,transparent)] px-1.5 py-0.5 font-retro text-[12px] text-muted-foreground sm:inline-block">
          {visible.length}/{PROJECTS.length}
        </kbd>
      </div>

      {/* Tag filter bar */}
      <div className="mb-8 flex flex-wrap items-center gap-1.5 border border-[color-mix(in_oklch,var(--neon-magenta)_22%,transparent)] bg-[color-mix(in_oklch,var(--neon-magenta)_5%,transparent)] p-2">
        <span className="mr-1 flex items-center gap-1.5 font-pixel text-[12px] text-muted-foreground">
          <Filter size={10} className="text-[var(--neon-magenta)]" />
          FILTER:
        </span>
        <button
          onClick={() => setTag(null)}
          className={cn(
            "border px-2 py-1 font-retro text-[13px] transition-all",
            activeTag === null
              ? "border-[var(--neon-magenta)] bg-[color-mix(in_oklch,var(--neon-magenta)_18%,transparent)] neon-magenta"
              : "border-[color-mix(in_oklch,var(--ring)_25%,transparent)] text-muted-foreground hover:text-foreground hover:border-[color-mix(in_oklch,var(--ring)_45%,transparent)]",
          )}
        >
          ALL ({PROJECTS.length})
        </button>
        {allTags.map((t) => {
          const isActive = activeTag === t;
          const count = PROJECTS.filter((p) => p.tags.includes(t)).length;
          return (
            <button
              key={t}
              onClick={() => setTag(isActive ? null : t)}
              className={cn(
                "border px-2 py-1 font-retro text-[13px] transition-all",
                isActive
                  ? "border-[var(--neon-green)] bg-[color-mix(in_oklch,var(--neon-green)_16%,transparent)] neon-green"
                  : "border-[color-mix(in_oklch,var(--ring)_25%,transparent)] text-muted-foreground hover:text-foreground hover:border-[color-mix(in_oklch,var(--ring)_45%,transparent)]",
              )}
              aria-pressed={isActive}
            >
              #{t} <span className="opacity-50">({count})</span>
            </button>
          );
        })}
        {hasFilter && (
          <button
            onClick={clearAll}
            className="ml-auto flex items-center gap-1 border border-[color-mix(in_oklch,var(--neon-amber)_40%,transparent)] px-2 py-1 font-retro text-[13px] text-[var(--neon-amber)] transition-all hover:border-[var(--neon-amber)]"
            aria-label="Clear all filters"
          >
            <X size={11} /> CLEAR
          </button>
        )}
      </div>

      {/* Result count when filtered */}
      <AnimatePresence>
        {hasFilter && visible.length !== PROJECTS.length && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 overflow-hidden"
          >
            <p className="font-retro text-base text-muted-foreground">
              <span className="neon-green">{">"}</span> Showing{" "}
              <span className="neon-green">{visible.length}</span> of {PROJECTS.length} projects
              {activeTag && <> tagged <span className="neon-magenta">#{activeTag}</span></>}
              {query.trim() && <> matching <span className="neon-amber">"{query.trim()}"</span></>}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layout
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <div className="py-16 text-center font-retro text-base text-muted-foreground">
          {">"} no projects match{" "}
          {query.trim() ? <span className="neon-amber">"{query.trim()}"</span> : "this filter"}
          {" — "}
          <button onClick={clearAll} className="neon-green underline-offset-2 hover:underline">
            clear filters
          </button>
        </div>
      )}
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const viewDetails = () => {
    openProjectModal(project);
    unlock("deep_dive");
    if (project.kind === "video") unlock("cinephile");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
      className="flex min-h-[300px] flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary font-sans text-sm font-semibold text-secondary-foreground">
            {project.initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-sans text-base font-semibold leading-snug text-foreground">
              {project.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-muted-foreground">
              {kindMeta[project.kind].icon}
              {kindMeta[project.kind].label}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 font-sans text-xs text-secondary-foreground">
          {project.category}
        </span>
      </div>

      <p className="mt-5 flex-1 font-sans text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border px-2.5 py-1 font-sans text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <button
          type="button"
          onClick={viewDetails}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Info size={15} /> View details
        </button>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 font-sans text-sm font-medium text-primary transition-colors hover:bg-secondary"
        >
          Visit project <ExternalLink size={14} />
        </a>
      </div>
    </motion.article>
  );
}
