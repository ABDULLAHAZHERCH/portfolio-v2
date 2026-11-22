"use client";

import { ArrowUpRight, Code2, Star } from "lucide-react";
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

  const visibleProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="flex flex-col gap-6">
      {/* Category filter bar derived directly from project data */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {(["All", ...categories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`group relative cursor-pointer rounded-full px-3 py-1 font-mono text-xs transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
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
        <span className="font-mono text-xs text-muted">
          <span className="text-accent">
            {String(visibleProjects.length).padStart(2, "0")}
          </span>{" "}
          / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Project cards grid */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <article className="group relative flex min-w-0 flex-col justify-between gap-4 rounded-xl border-hairline bg-bg p-4 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:p-5">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/45 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
      />

      <div className="relative flex min-w-0 flex-col gap-3">
        {/* Top meta row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
              <Star aria-hidden className="size-2.5" strokeWidth={2} />
              Featured
            </span>
          )}
        </div>

        {/* Title & description */}
        <div className="flex flex-col gap-1.5">
          <h3 className="break-words font-display text-base font-bold leading-snug tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="break-words text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        {/* Tech pills */}
        {project.tags.length > 0 && (
          <ul
            aria-label="Technologies"
            className="flex flex-wrap gap-1.5 pt-1"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Optional Demo / Code links */}
      {hasLinks && (
        <div className="relative flex flex-wrap items-center gap-2 border-t border-border pt-3.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link relative inline-flex items-center gap-1.5 rounded-lg border border-accent/35 bg-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-accent transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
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
              className="group/link relative inline-flex items-center gap-1.5 rounded-lg border-hairline bg-surface-elevated px-3 py-1.5 font-mono text-xs text-foreground transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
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
