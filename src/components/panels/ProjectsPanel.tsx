"use client";

import { ArrowUpRight, ChevronDown, Code2, Star } from "lucide-react";
import { useMemo, useState } from "react";
import {
  abdullahAzherChaudhary,
  type Project,
} from "@/data/abdullah_azher_chaudhary.data";

const { projects } = abdullahAzherChaudhary;

export default function ProjectsPanel() {
  const categories = useMemo(() => {
    const seen = new Set<Project["category"]>();
    for (const p of projects) seen.add(p.category);
    return Array.from(seen);
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | Project["category"]
  >("All");
  // Mobile-only collapsible state (desktop md+ always shows full cards via `md:block`).
  const [expandedId, setExpandedId] = useState<number | null>(
    projects[0]?.id ?? null,
  );

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* Category filter bar — horizontally scrollable single row on mobile, wraps cleanly on sm+ */}
      <div className="flex items-center justify-between gap-2 sm:flex-wrap sm:gap-3">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="-mx-1 flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto px-1 py-0.5 sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0"
        >
          {(["All", ...categories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  const first =
                    cat === "All"
                      ? projects[0]
                      : projects.find((p) => p.category === cat);
                  setExpandedId(first?.id ?? null);
                }}
                className={`group relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[11px] transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:px-3 sm:text-xs ${
                  active
                    ? "border border-accent bg-accent font-medium text-bg"
                    : "border-hairline bg-surface-elevated text-muted hover:text-foreground"
                }`}
              >
                {!active && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-full border border-accent/50 bg-accent/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                )}
                <span className="relative">{cat}</span>
              </button>
            );
          })}
        </div>
        <span className="shrink-0 font-mono text-[11px] text-muted sm:text-xs">
          <span className="text-accent">
            {String(visibleProjects.length).padStart(2, "0")}
          </span>{" "}
          / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Project cards grid (compact collapsible items on mobile, always expanded cards on md+) */}
      <div className="grid grid-cols-1 gap-2.5 md:gap-4 xl:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            mobileOpen={expandedId === project.id}
            onToggleMobile={() =>
              setExpandedId((prev) => (prev === project.id ? null : project.id))
            }
          />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  mobileOpen,
  onToggleMobile,
}: {
  project: Project;
  mobileOpen: boolean;
  onToggleMobile: () => void;
}) {
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <article
      className={`group relative flex min-w-0 flex-col justify-between rounded-xl border bg-bg p-3.5 transition-transform duration-200 md:gap-4 md:border-border md:p-5 md:hover:-translate-y-0.5 md:active:translate-y-0 ${
        mobileOpen ? "border-accent/40" : "border-border"
      }`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/45 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
      />

      <div className="relative flex min-w-0 flex-col md:gap-3">
        {/* Mobile collapsible trigger / Desktop static header */}
        <button
          type="button"
          onClick={onToggleMobile}
          aria-expanded={mobileOpen}
          className="flex w-full cursor-pointer items-start justify-between gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:pointer-events-none md:cursor-default"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-2">
            <div className="flex flex-wrap items-center gap-2 md:justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted md:text-[11px]">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-accent md:px-2.5 md:text-[10px]">
                  <Star aria-hidden className="size-2.5" strokeWidth={2} />
                  Featured
                </span>
              )}
            </div>

            <h3 className="break-words font-display text-sm font-bold leading-snug tracking-tight text-foreground md:text-base">
              {project.title}
            </h3>
          </div>

          <ChevronDown
            aria-hidden
            className={`mt-1 size-4 shrink-0 transition-transform duration-200 md:hidden ${
              mobileOpen ? "rotate-180 text-accent" : "text-muted"
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Collapsible body on mobile; always visible on md+ */}
        <div
          className={
            mobileOpen
              ? "mt-2.5 flex flex-col gap-3 md:mt-0"
              : "hidden flex-col gap-3 md:flex"
          }
        >
          <p className="break-words text-xs leading-relaxed text-muted md:text-sm">
            {project.description}
          </p>

          {project.tags.length > 0 && (
            <ul
              aria-label="Technologies"
              className="flex flex-wrap gap-1.5 pt-0.5"
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-muted md:text-[11px]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Optional Demo / Code links (shown when expanded on mobile, always shown on md+) */}
      {hasLinks && (
        <div
          className={`relative flex-wrap items-center gap-2 border-t border-border pt-3 ${
            mobileOpen ? "mt-3 flex md:mt-0" : "hidden md:flex"
          }`}
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link relative inline-flex items-center gap-1.5 rounded-lg border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:px-3 md:py-1.5 md:text-xs"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent bg-accent/15 opacity-0 transition-opacity duration-200 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
              />
              <span className="relative">Demo</span>
              <ArrowUpRight
                aria-hidden
                className="relative size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link relative inline-flex items-center gap-1.5 rounded-lg border-hairline bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-foreground transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:px-3 md:py-1.5 md:text-xs"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/50 bg-accent/10 opacity-0 transition-opacity duration-200 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
              />
              <Code2
                aria-hidden
                className="relative size-3.5 text-muted group-hover/link:text-accent"
                strokeWidth={1.6}
              />
              <span className="relative">Code</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
