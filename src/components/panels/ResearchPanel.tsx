"use client";

import {
  Award,
  ChevronDown,
  FlaskConical,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

const { research, education, certificationsAndAwards } = abdullahAzherChaudhary;

type ResearchSubSection = "focus" | "education" | "awards";

export default function ResearchPanel() {
  // Mobile-only collapsible subsections (desktop md+ shows all 3 sections open).
  const [openSection, setOpenSection] = useState<ResearchSubSection | null>(
    "focus",
  );

  const toggle = (key: ResearchSubSection) =>
    setOpenSection((prev) => (prev === key ? null : key));

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      {/* AI & Research Focus Areas */}
      {research.length > 0 && (
        <section
          aria-labelledby="research-focus-heading"
          className="flex flex-col gap-3 md:gap-4"
        >
          <button
            type="button"
            onClick={() => toggle("focus")}
            aria-expanded={openSection === "focus"}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border-hairline bg-bg/70 px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:pointer-events-none md:cursor-default md:rounded-none md:border-0 md:bg-transparent md:p-0"
          >
            <h3
              id="research-focus-heading"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-foreground md:text-xs md:text-muted"
            >
              <FlaskConical
                aria-hidden
                className="size-3.5 text-accent"
                strokeWidth={1.6}
              />
              Research Focus
            </h3>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted md:text-xs">
              <span>
                <span className="text-accent">
                  {String(research.length).padStart(2, "0")}
                </span>{" "}
                areas
              </span>
              <ChevronDown
                aria-hidden
                className={`size-4 transition-transform duration-200 md:hidden ${
                  openSection === "focus" ? "rotate-180 text-accent" : ""
                }`}
                strokeWidth={1.6}
              />
            </span>
          </button>

          <div
            className={
              openSection === "focus"
                ? "grid grid-cols-1 gap-3 md:gap-4 xl:grid-cols-2"
                : "hidden grid-cols-1 gap-4 md:grid xl:grid-cols-2"
            }
          >
            {research.map((item) => (
              <article
                key={item.title}
                className="group relative flex min-w-0 flex-col justify-between gap-3 rounded-xl border-hairline bg-bg p-3.5 md:gap-4 md:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/35 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="relative flex flex-col gap-1.5 md:gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent md:text-[11px]">
                    {item.area}
                  </span>
                  <h4 className="break-words font-display text-sm font-bold leading-snug tracking-tight text-foreground md:text-base">
                    {item.title}
                  </h4>
                  <p className="break-words text-xs leading-relaxed text-muted md:text-sm">
                    {item.summary}
                  </p>
                </div>

                {item.tags.length > 0 && (
                  <ul
                    aria-label="Research topics"
                    className="relative flex flex-wrap gap-1.5"
                  >
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-muted md:text-[11px]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section
          aria-labelledby="education-heading"
          className="flex flex-col gap-3 md:gap-4"
        >
          <button
            type="button"
            onClick={() => toggle("education")}
            aria-expanded={openSection === "education"}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border-hairline bg-bg/70 px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:pointer-events-none md:cursor-default md:rounded-none md:border-0 md:bg-transparent md:p-0"
          >
            <h3
              id="education-heading"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-foreground md:text-xs md:text-muted"
            >
              <GraduationCap
                aria-hidden
                className="size-3.5 text-accent"
                strokeWidth={1.6}
              />
              Education
            </h3>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted md:text-xs">
              <span>
                <span className="text-accent">
                  {String(education.length).padStart(2, "0")}
                </span>{" "}
                degrees
              </span>
              <ChevronDown
                aria-hidden
                className={`size-4 transition-transform duration-200 md:hidden ${
                  openSection === "education" ? "rotate-180 text-accent" : ""
                }`}
                strokeWidth={1.6}
              />
            </span>
          </button>

          <div
            className={
              openSection === "education"
                ? "flex flex-col gap-3 md:gap-4"
                : "hidden flex-col gap-4 md:flex"
            }
          >
            {education.map((edu) => (
              <article
                key={`${edu.degree}-${edu.institution}`}
                className="group relative flex min-w-0 flex-col gap-2.5 rounded-xl border-hairline bg-bg p-3.5 md:gap-3 md:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/35 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h4 className="break-words font-display text-sm font-bold leading-snug tracking-tight text-foreground md:text-base">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 break-words text-xs text-muted md:text-sm">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:flex-col sm:items-end sm:gap-1">
                    <time
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] md:px-2.5 md:text-xs ${
                        edu.endDate === "Present"
                          ? "border border-accent/35 bg-accent/10 font-medium text-accent"
                          : "border-hairline bg-surface-elevated text-foreground"
                      }`}
                    >
                      {edu.startDate} — {edu.endDate}
                    </time>
                    <div className="flex flex-wrap items-center gap-2">
                      {edu.cgpa && (
                        <span className="rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-medium text-accent md:text-[11px]">
                          CGPA {edu.cgpa}
                        </span>
                      )}
                      {edu.location && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted md:text-[11px]">
                          <MapPin
                            aria-hidden
                            className="size-3 shrink-0"
                            strokeWidth={1.5}
                          />
                          <span>{edu.location}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {edu.description && (
                  <p className="relative text-xs leading-relaxed text-muted md:text-sm">
                    {edu.description}
                  </p>
                )}

                {edu.achievements.length > 0 && (
                  <ul className="relative flex flex-col gap-1.5 border-t border-border pt-2.5 text-xs leading-relaxed text-muted md:pt-3 md:text-sm">
                    {edu.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/70 md:mt-2"
                        />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Honors & Certifications */}
      {certificationsAndAwards.length > 0 && (
        <section
          aria-labelledby="awards-heading"
          className="flex flex-col gap-3 md:gap-4"
        >
          <button
            type="button"
            onClick={() => toggle("awards")}
            aria-expanded={openSection === "awards"}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border-hairline bg-bg/70 px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:pointer-events-none md:cursor-default md:rounded-none md:border-0 md:bg-transparent md:p-0"
          >
            <h3
              id="awards-heading"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-foreground md:text-xs md:text-muted"
            >
              <Award
                aria-hidden
                className="size-3.5 text-accent"
                strokeWidth={1.6}
              />
              Honors &amp; Certifications
            </h3>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted md:text-xs">
              <span>
                <span className="text-accent">
                  {String(certificationsAndAwards.length).padStart(2, "0")}
                </span>{" "}
                items
              </span>
              <ChevronDown
                aria-hidden
                className={`size-4 transition-transform duration-200 md:hidden ${
                  openSection === "awards" ? "rotate-180 text-accent" : ""
                }`}
                strokeWidth={1.6}
              />
            </span>
          </button>

          <ul
            className={
              openSection === "awards"
                ? "flex flex-col divide-y divide-border overflow-hidden rounded-xl border-hairline bg-bg"
                : "hidden flex-col divide-y divide-border overflow-hidden rounded-xl border-hairline bg-bg md:flex"
            }
          >
            {certificationsAndAwards.map((entry) => (
              <li
                key={`${entry.title}-${entry.date}`}
                className="flex items-start justify-between gap-3 px-3.5 py-3 sm:items-center sm:gap-4 sm:px-5 sm:py-3.5"
              >
                <div className="min-w-0">
                  <p className="break-words text-xs font-medium text-foreground md:text-sm">
                    {entry.title}
                  </p>
                  <p className="break-words text-[11px] text-muted md:text-xs">
                    {entry.issuer}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-accent md:text-xs">
                  {entry.date}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
