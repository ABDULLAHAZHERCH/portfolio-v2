"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import type { Ref } from "react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";
import type { SectionId } from "./CenterFigure";
import {
  formatIndex,
  layoutTransition,
  panelId,
  type SectionMeta,
} from "./sections";

const data = abdullahAzherChaudhary;

// Precomputed real micro-preview data directly from `abdullah_azher_chaudhary.data.ts`
const featuredProjects = data.projects.filter((p) => p.featured);
const topFeaturedTitles = featuredProjects.slice(0, 3).map((p) => p.title);

const latestExperience = data.experience[0];
const organizationCount = new Set(data.experience.map((e) => e.organization))
  .size;

const primaryResearch = data.research[0];

const highlightedSkills = [
  data.skills[0]?.items[0],
  data.skills[1]?.items[0],
  data.skills[1]?.items[2],
  data.skills[2]?.items[0],
].filter((item): item is string => Boolean(item));

const socialLabels = data.contact.links.map((link) => link.label).join(" · ");

type OrbitNodeProps = {
  section: SectionMeta;
  /** Position in `SECTIONS`, used for the mono index label. */
  index: number;
  /** `orbit` = kinetic stacked card in Hub semicircle, `dock` = compact stack pill in Focused dock. */
  variant: "orbit" | "dock";
  /** Controlled hover/focus preview state (Hub semicircle). */
  isHovered?: boolean;
  /** Whether this section is currently expanded (for `aria-expanded`). */
  isExpanded?: boolean;
  /** Active section dependency so docked items only project layout on section switch. */
  layoutDep?: SectionId | null;
  buttonRef?: Ref<HTMLButtonElement>;
  onSelect: (id: SectionId) => void;
  /** Fired on pointer hover / keyboard focus for peek preview + neighbor repulsion. */
  onActiveChange?: (active: boolean) => void;
};

const FAN_TRANSITION = {
  type: "spring" as const,
  stiffness: 290,
  damping: 24,
  mass: 0.75,
};

/**
 * Kinetic stacked card node using lightweight `m.*` primitives (works with `<LazyMotion>`).
 * - In Hub State: physical mini card deck with 2 offset ghost backing cards that
 *   fan out on hover/focus while expanding into a live data peek preview.
 * - In Focused State: compact vertical stack switcher item.
 */
export default function OrbitNode({
  section,
  index,
  variant,
  isHovered = false,
  isExpanded = false,
  layoutDep = null,
  buttonRef,
  onSelect,
  onActiveChange,
}: OrbitNodeProps) {
  const Icon = section.icon;
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDock = variant === "dock";

  if (isDock) {
    return (
      <m.div
        layout={prefersReducedMotion ? false : "position"}
        layoutDependency={layoutDep}
        transition={layoutTransition}
        className="group/dock relative w-full"
      >
        {/* Subtle tucked backing card for compact stack switcher aesthetic */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-1.5 -bottom-1 top-1 rounded-xl border border-border/70 bg-bg transition-[transform,opacity] duration-200 group-hover/dock:translate-x-1 group-hover/dock:translate-y-0.5 group-hover/dock:border-accent/40"
        />
        <m.button
          ref={buttonRef}
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId(section.id)}
          onClick={() => onSelect(section.id)}
          whileHover={prefersReducedMotion ? undefined : { x: 4 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ borderRadius: 14 }}
          className="group pointer-events-auto relative flex h-11 w-full cursor-pointer items-center justify-between whitespace-nowrap border-hairline bg-surface px-3.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/60 bg-surface-elevated opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:bg-accent/10"
          />
          <span className="relative flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium text-accent opacity-85 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {formatIndex(index)}
            </span>
            <Icon
              aria-hidden
              className="size-4 text-muted transition-opacity duration-200 group-hover:text-accent group-focus-visible:text-accent"
              strokeWidth={1.6}
            />
            <span className="font-display text-sm font-bold tracking-tight">
              {section.label}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden
            className="relative size-3.5 text-accent opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
            strokeWidth={1.75}
          />
        </m.button>
      </m.div>
    );
  }

  return (
    <div
      onMouseEnter={() => onActiveChange?.(true)}
      onMouseLeave={() => onActiveChange?.(false)}
      className="pointer-events-auto relative w-[212px]"
    >
      {/* Back ghost card #2 (deepest tucked layer) */}
      <m.span
        aria-hidden
        initial={false}
        animate={
          prefersReducedMotion
            ? { x: 6, y: 7, rotate: 0, opacity: isHovered ? 0.85 : 0.45 }
            : isHovered
              ? { x: 13, y: 12, rotate: 5.5, scale: 0.985, opacity: 0.9 }
              : { x: 6, y: 7, rotate: 2.4, scale: 0.96, opacity: 0.52 }
        }
        transition={FAN_TRANSITION}
        className={`pointer-events-none absolute inset-0 rounded-2xl border bg-bg will-change-transform ${
          isHovered ? "border-accent/40" : "border-border/70"
        }`}
      />

      {/* Back ghost card #1 (mid tucked layer) */}
      <m.span
        aria-hidden
        initial={false}
        animate={
          prefersReducedMotion
            ? { x: 3, y: 3.5, rotate: 0, opacity: isHovered ? 0.95 : 0.72 }
            : isHovered
              ? { x: -10, y: 9, rotate: -4.2, scale: 0.99, opacity: 0.96 }
              : { x: 3, y: 3.5, rotate: 1.1, scale: 0.98, opacity: 0.78 }
        }
        transition={FAN_TRANSITION}
        className={`pointer-events-none absolute inset-0 rounded-2xl border bg-surface-elevated/90 will-change-transform ${
          isHovered ? "border-accent/65" : "border-border"
        }`}
      />

      {/* Main interactive deck card */}
      <m.button
        ref={buttonRef}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId(section.id)}
        onClick={() => onSelect(section.id)}
        onFocus={() => onActiveChange?.(true)}
        onBlur={() => onActiveChange?.(false)}
        initial={false}
        animate={
          prefersReducedMotion
            ? undefined
            : isHovered
              ? { y: -4, scale: 1.04 }
              : { y: 0, scale: 1 }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 24,
        }}
        style={{ borderRadius: 16 }}
        className={`group relative flex w-full cursor-pointer flex-col overflow-hidden border bg-surface px-4 py-3 text-left text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
          isHovered ? "border-accent bg-surface-elevated" : "border-border"
        }`}
      >
        {/* Subtle accent sheen on hover */}
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-[inherit] bg-accent/[0.04] transition-opacity duration-200 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Card header: index + icon + arrow */}
        <div className="relative flex w-full items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium text-accent">
              {formatIndex(index)}
            </span>
            <Icon
              aria-hidden
              className={`size-3.5 transition-opacity duration-200 ${
                isHovered ? "text-accent" : "text-muted"
              }`}
              strokeWidth={1.65}
            />
          </span>

          <ArrowUpRight
            aria-hidden
            className={`size-3.5 transition-[transform,opacity] duration-200 ${
              isHovered
                ? "translate-x-0.5 -translate-y-0.5 text-accent opacity-100"
                : "text-muted opacity-50"
            }`}
            strokeWidth={1.75}
          />
        </div>

        {/* Display title */}
        <span className="relative mt-1.5 block font-display text-[15px] font-bold leading-tight tracking-tight text-foreground">
          {section.label}
        </span>

        {/* Live data peek preview revealed on hover / focus */}
        <AnimatePresence initial={false}>
          {isHovered && (
            <m.div
              key="peek"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full overflow-hidden"
            >
              <div className="mt-2.5 border-t border-border pt-2.5">
                <NodePeekPreview id={section.id} />
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </m.button>
    </div>
  );
}

/** Real micro-data preview pulled strictly from `abdullah_azher_chaudhary.data.ts`. */
export function NodePeekPreview({ id }: { id: SectionId }) {
  switch (id) {
    case "projects":
      return (
        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
            {String(featuredProjects.length).padStart(2, "0")} featured ·{" "}
            {String(data.projects.length).padStart(2, "0")} total
          </p>
          <ul className="flex flex-col gap-1">
            {topFeaturedTitles.map((title) => (
              <li
                key={title}
                className="flex items-center gap-1.5 text-[11px] leading-snug text-foreground/90"
              >
                <span
                  aria-hidden
                  className="size-1 shrink-0 rounded-full bg-accent"
                />
                <span className="truncate">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "experience":
      return (
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
            {String(organizationCount).padStart(2, "0")} organizations
          </p>
          {latestExperience && (
            <>
              <p className="line-clamp-1 text-[11px] font-medium leading-snug text-foreground">
                {latestExperience.title}
              </p>
              <p className="truncate font-mono text-[10px] text-muted">
                {latestExperience.organization}
              </p>
            </>
          )}
        </div>
      );

    case "research":
      return (
        <div className="flex flex-col gap-1">
          {primaryResearch && (
            <>
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-accent">
                {primaryResearch.area}
              </p>
              <p className="line-clamp-2 text-[11px] font-medium leading-snug text-foreground/95">
                {primaryResearch.title}
              </p>
            </>
          )}
        </div>
      );

    case "skills":
      return (
        <div className="flex flex-wrap gap-1">
          {highlightedSkills.map((skill) => (
            <span
              key={skill}
              className="rounded border-hairline bg-bg px-1.5 py-0.5 font-mono text-[10px] text-foreground/90"
            >
              {skill}
            </span>
          ))}
        </div>
      );

    case "contact":
      return (
        <div className="flex flex-col gap-1">
          <p className="truncate text-[11px] font-medium text-foreground">
            {data.contact.location}
          </p>
          <p className="truncate font-mono text-[10px] text-accent">
            {data.contact.email}
          </p>
          {socialLabels && (
            <p className="truncate font-mono text-[10px] text-muted">
              {socialLabels}
            </p>
          )}
        </div>
      );
  }
}

/** Compact one-line summary for collapsed mobile cards. */
export function getMobileCardSummary(id: SectionId): string {
  switch (id) {
    case "projects":
      return `${featuredProjects.length} featured · ${topFeaturedTitles.slice(0, 2).join(", ")}`;
    case "experience":
      return latestExperience
        ? `${latestExperience.title} · ${organizationCount} orgs`
        : `${organizationCount} organizations`;
    case "research":
      return primaryResearch ? primaryResearch.title : "";
    case "skills":
      return highlightedSkills.join(" · ");
    case "contact":
      return `${data.contact.location} · ${data.contact.email}`;
  }
}
