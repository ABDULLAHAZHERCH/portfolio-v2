"use client";

import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

const { skills } = abdullahAzherChaudhary;

export default function SkillsPanel() {
  const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          Technical Stack
        </p>
        <span className="font-mono text-xs text-muted">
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

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {skills.map((group) => (
          <section
            key={group.name}
            aria-label={group.name}
            className="flex min-w-0 flex-col gap-4 rounded-xl border-hairline bg-bg p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <h3 className="break-words font-display text-sm font-bold tracking-tight text-foreground">
                {group.name}
              </h3>
              <span className="shrink-0 font-mono text-[11px] font-medium text-accent">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>

            {group.items.length > 0 && (
              <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="group relative rounded-lg border-hairline bg-surface-elevated px-3 py-1.5 font-mono text-xs text-foreground"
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
        ))}
      </div>
    </div>
  );
}
