"use client";

import { MapPin } from "lucide-react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

const { experience } = abdullahAzherChaudhary;

export default function ExperiencePanel() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          Career Timeline
        </p>
        <span className="font-mono text-xs text-muted">
          <span className="text-accent">
            {String(experience.length).padStart(2, "0")}
          </span>{" "}
          roles
        </span>
      </div>

      <ol className="relative flex flex-col gap-4 border-l border-border pl-4 sm:gap-5 sm:pl-6">
        {experience.map((role) => {
          const isCurrent = role.endDate === "Present";
          return (
            <li
              key={`${role.title}-${role.organization}-${role.startDate}`}
              className="relative min-w-0"
            >
              {/* Timeline marker centered on the 1px left rail */}
              <span
                aria-hidden
                className={`absolute -left-[20.5px] top-5 size-2 rounded-full border sm:-left-[28.5px] ${
                  isCurrent
                    ? "border-accent bg-accent"
                    : "border-border bg-surface-elevated"
                }`}
              />

              <article className="group relative flex min-w-0 flex-col gap-3 rounded-xl border-hairline bg-bg p-4 sm:p-5">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/35 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="break-words font-display text-base font-bold leading-snug tracking-tight text-foreground">
                      {role.title}
                    </h3>
                    <p className="mt-0.5 break-words text-sm text-muted">
                      {role.organization}
                    </p>
                  </div>

                  <div className="flex min-w-0 max-w-full shrink-0 flex-col items-start gap-1 sm:items-end">
                    <time
                      className={`rounded-md px-2.5 py-0.5 font-mono text-xs ${
                        isCurrent
                          ? "border border-accent/35 bg-accent/10 font-medium text-accent"
                          : "border-hairline bg-surface-elevated text-foreground"
                      }`}
                    >
                      {role.startDate} — {role.endDate}
                    </time>
                    {role.location && (
                      <span className="inline-flex max-w-full items-center gap-1 break-words font-mono text-[11px] text-muted">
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

                {/* Impact bullet */}
                {role.description && (
                  <ul className="relative flex flex-col gap-1.5 text-sm leading-relaxed text-muted">
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70"
                      />
                      <span>{role.description}</span>
                    </li>
                  </ul>
                )}

                {/* Related skills */}
                {role.skills.length > 0 && (
                  <ul
                    aria-label="Role skills"
                    className="relative flex flex-wrap gap-1.5 pt-1"
                  >
                    {role.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
