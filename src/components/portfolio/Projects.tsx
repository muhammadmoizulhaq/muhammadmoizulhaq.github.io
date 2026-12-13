"use client";

import * as React from "react";
import {
  ExternalLink,
  Youtube,
  ShoppingBag,
  Store,
  Globe,
  Info,
  Search,
} from "lucide-react";
import { SectionTitle } from "./About";
import { PROJECTS, type Project } from "@/lib/portfolio-data";
import { openProjectModal } from "./ProjectModal";

const kindMeta: Record<Project["kind"], { icon: React.ReactNode; label: string }> = {
  site: { icon: <Globe size={14} />, label: "Website" },
  store: { icon: <Store size={14} />, label: "Store" },
  marketplace: { icon: <ShoppingBag size={14} />, label: "Marketplace" },
  video: { icon: <Youtube size={14} />, label: "Video" },
};

const categories: Array<Project["category"] | "All"> = [
  "All",
  "Game",
  "Experience",
  "Tool",
  "Video",
];

export function Projects() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<Project["category"] | "All">("All");
  const visible = React.useMemo(() => {
    let list = PROJECTS;
    if (category !== "All") list = list.filter((project) => project.category === category);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (project) =>
          project.title.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.category.toLowerCase().includes(q) ||
          project.tags.some((tag) => tag.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [category, query]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle title="Selected projects" />
      <p className="mb-6 max-w-3xl text-base text-muted-foreground">
        A selection of gameplay, multiplayer, and immersive projects.
      </p>

      <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <label className="relative block">
          <span className="sr-only">Search projects</span>
          <Search
            size={17}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            className="min-h-11 w-full rounded-lg border border-border bg-background py-2 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <label>
          <span className="sr-only">Filter by project type</span>
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as Project["category"] | "All")
            }
            className="min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {categories.map((option) => (
              <option key={option} value={option}>
                {option === "All" ? "All project types" : option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">
        Showing {visible.length} of {PROJECTS.length} projects
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="py-12 text-center text-sm text-muted-foreground">
          <p>No projects match these filters.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setCategory("All"); }}
            className="mt-2 font-medium text-primary underline-offset-4 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const viewDetails = () => {
    openProjectModal(project);
  };

  return (
    <article className="flex min-h-[300px] flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary font-sans text-sm font-semibold text-secondary-foreground">
            {project.initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-sans text-base font-semibold leading-snug text-foreground">
              {project.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              {kindMeta[project.kind].icon}
              {kindMeta[project.kind].label}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
          {project.category}
        </span>
      </div>

      <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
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
    </article>
  );
}
