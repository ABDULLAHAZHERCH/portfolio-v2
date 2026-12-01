"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

const { experience } = abdullahAzherChaudhary;

export default function ExperiencePanel() {
  // Mobile-only collapsible state (first role open by default; desktop md+ always shows all).
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted sm:text-xs">
          Career Timeline
        </p>
        <span className="font-mono text-[11px] text-muted sm:text-xs">
          <span className="text-accent">
            {String(experience.length).padStart(2, "0")}
          </span>{" "}
          roles
        </span>
      </div>

      <ol className="relative flex flex-col gap-3 border-l border-border pl-4 sm:gap-5 sm:pl-6">
        {experience.map((role, index) => {
          const isCurrent = role.endDate === "Present";
          const mobileOpen = openIndex === index;
          return (
            <li
              key={`${role.title}-${role.organization}-${role.startDate}`}
              className="relative min-w-0"
            >
              {/* Timeline marker centered on the 1px left rail */}
              <span
                aria-hidden
                className={`absolute -left-[20.5px] top-4 size-2 rounded-full border sm:-left-[28.5px] sm:top-5 ${
                  isCurrent
                    ? "border-accent bg-accent"
                    : "border-border bg-surface-elevated"
                }`}
              />

              <article
                className={`group relative flex min-w-0 flex-col rounded-xl border bg-bg p-3.5 md:gap-3 md:border-border md:p-5 ${
                  mobileOpen ? "border-accent/40" : "border-border"
                }`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/35 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((prev) => (prev === index ? null : index))
                  }
                  aria-expanded={mobileOpen}
                  className="relative flex w-full cursor-pointer items-start justify-between gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:pointer-events-none md:cursor-default"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <h3 className="break-words font-display text-sm font-bold leading-snug tracking-tight text-foreground md:text-base">
                        {role.title}
                      </h3>
                      <p className="mt-0.5 break-words text-xs text-muted md:text-sm">
                        {role.organization}
                      </p>
                    </div>

                    <div className="flex min-w-0 max-w-full shrink-0 flex-col items-start gap-1 sm:items-end">
                      <time
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] md:px-2.5 md:text-xs ${
                          isCurrent
                            ? "border border-accent/35 bg-accent/10 font-medium text-accent"
                            : "border-hairline bg-surface-elevated text-foreground"
                        }`}
                      >
                        {role.startDate} — {role.endDate}
                      </time>
                      {role.location && (
                        <span className="hidden max-w-full items-center gap-1 break-words font-mono text-[11px] text-muted md:inline-flex">
                          <MapPin
                            aria-hidden
                            className="size-3 shrink-0 text-muted"
                            strokeWidth={1.5}
                          />
                          <span>{role.location}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <ChevronDown
                    aria-hidden
                    className={`mt-1 size-4 shrink-0 transition-transform duration-200 md:hidden ${
                      mobileOpen ? "rotate-180 text-accent" : "text-muted"
                    }`}
                    strokeWidth={1.6}
                  />
                </button>

                {/* Collapsible details on mobile; always open on md+ */}
                <div
                  className={
                    mobileOpen
                      ? "relative mt-2.5 flex flex-col gap-2.5 border-t border-border pt-2.5 md:mt-0 md:border-t-0 md:pt-0"
                      : "relative hidden flex-col gap-2.5 md:flex"
                  }
                >
                  {role.location && (
                    <span className="inline-flex max-w-full items-center gap-1 break-words font-mono text-[10px] text-muted md:hidden">
                      <MapPin
                        aria-hidden
                        className="size-3 shrink-0 text-muted"
                        strokeWidth={1.5}
                      />
                      <span>{role.location}</span>
                    </span>
                  )}

                  {role.description && (
                    <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-muted md:text-sm">
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/70 md:mt-2"
                        />
                        <span>{role.description}</span>
                      </li>
                    </ul>
                  )}

                  {role.skills.length > 0 && (
                    <ul
                      aria-label="Role skills"
                      className="flex flex-wrap gap-1.5 pt-0.5"
                    >
                      {role.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-muted md:text-[11px]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
