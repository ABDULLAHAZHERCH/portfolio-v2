"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

const { skills } = abdullahAzherChaudhary;

export default function SkillsPanel() {
  const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0);
  // Mobile-only collapsible groups (first open by default; desktop md+ always shows all).
  const [openGroup, setOpenGroup] = useState<string | null>(
    skills[0]?.name ?? null,
  );

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted sm:text-xs">
          Technical Stack
        </p>
        <span className="font-mono text-[11px] text-muted sm:text-xs">
          <span className="text-accent">
            {String(skills.length).padStart(2, "0")}
          </span>{" "}
          groups ·{" "}
          <span className="text-accent">
            {String(totalSkills).padStart(2, "0")}
          </span>{" "}
          tools
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:gap-4 xl:grid-cols-2">
        {skills.map((group) => {
          const mobileOpen = openGroup === group.name;
          return (
            <section
              key={group.name}
              aria-label={group.name}
              className={`flex min-w-0 flex-col rounded-xl border bg-bg p-3.5 md:gap-4 md:border-border md:p-5 ${
                mobileOpen ? "border-accent/40" : "border-border"
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenGroup((prev) =>
                    prev === group.name ? null : group.name,
                  )
                }
                aria-expanded={mobileOpen}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:pointer-events-none md:cursor-default md:border-b md:border-border md:pb-3 ${
                  mobileOpen ? "border-b border-border pb-2.5" : ""
                }`}
              >
                <h3 className="break-words font-display text-xs font-bold tracking-tight text-foreground sm:text-sm">
                  {group.name}
                </h3>
                <span className="inline-flex shrink-0 items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-accent">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={`size-4 text-muted transition-transform duration-200 md:hidden ${
                      mobileOpen ? "rotate-180 text-accent" : ""
                    }`}
                    strokeWidth={1.6}
                  />
                </span>
              </button>

              {group.items.length > 0 && (
                <ul
                  className={
                    mobileOpen
                      ? "mt-3 flex flex-wrap gap-1.5 md:mt-0 md:gap-2"
                      : "hidden flex-wrap gap-2 md:flex"
                  }
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group relative rounded-lg border-hairline bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-foreground md:px-3 md:py-1.5 md:text-xs"
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/50 bg-accent/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <span className="relative">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
