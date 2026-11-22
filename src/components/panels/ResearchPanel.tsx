"use client";

import { Award, FlaskConical, GraduationCap, MapPin } from "lucide-react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

const { research, education, certificationsAndAwards } = abdullahAzherChaudhary;

export default function ResearchPanel() {
  return (
    <div className="flex flex-col gap-8">
      {/* AI & Research Focus Areas */}
      {research.length > 0 && (
        <section
          aria-labelledby="research-focus-heading"
          className="flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3
              id="research-focus-heading"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted"
            >
              <FlaskConical
                aria-hidden
                className="size-3.5 text-accent"
                strokeWidth={1.6}
              />
              Research Focus
            </h3>
            <span className="font-mono text-xs text-muted">
              <span className="text-accent">
                {String(research.length).padStart(2, "0")}
              </span>{" "}
              areas
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {research.map((item) => (
              <article
                key={item.title}
                className="group relative flex min-w-0 flex-col justify-between gap-4 rounded-xl border-hairline bg-bg p-4 sm:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/35 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="relative flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {item.area}
                  </span>
                  <h4 className="break-words font-display text-base font-bold leading-snug tracking-tight text-foreground">
                    {item.title}
                  </h4>
                  <p className="break-words text-sm leading-relaxed text-muted">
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
                        className="rounded-md border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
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
          className="flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3
              id="education-heading"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted"
            >
              <GraduationCap
                aria-hidden
                className="size-3.5 text-accent"
                strokeWidth={1.6}
              />
              Education
            </h3>
            <span className="font-mono text-xs text-muted">
              <span className="text-accent">
                {String(education.length).padStart(2, "0")}
              </span>{" "}
              degrees
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {education.map((edu) => (
              <article
                key={`${edu.degree}-${edu.institution}`}
                className="group relative flex min-w-0 flex-col gap-3 rounded-xl border-hairline bg-bg p-4 sm:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-accent/35 bg-surface-elevated/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h4 className="break-words font-display text-base font-bold leading-snug tracking-tight text-foreground">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 break-words text-sm text-muted">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                    <time
                      className={`rounded-md px-2.5 py-0.5 font-mono text-xs ${
                        edu.endDate === "Present"
                          ? "border border-accent/35 bg-accent/10 font-medium text-accent"
                          : "border-hairline bg-surface-elevated text-foreground"
                      }`}
                    >
                      {edu.startDate} — {edu.endDate}
                    </time>
                    <div className="flex flex-wrap items-center gap-2">
                      {edu.cgpa && (
                        <span className="rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                          CGPA {edu.cgpa}
                        </span>
                      )}
                      {edu.location && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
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
                  <p className="relative text-sm leading-relaxed text-muted">
                    {edu.description}
                  </p>
                )}

                {edu.achievements.length > 0 && (
                  <ul className="relative flex flex-col gap-1.5 border-t border-border pt-3 text-sm leading-relaxed text-muted">
                    {edu.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start gap-2.5">
                        <span
                          aria-hidden
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70"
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
          className="flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3
              id="awards-heading"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted"
            >
              <Award
                aria-hidden
                className="size-3.5 text-accent"
                strokeWidth={1.6}
              />
              Honors &amp; Certifications
            </h3>
            <span className="font-mono text-xs text-muted">
              <span className="text-accent">
                {String(certificationsAndAwards.length).padStart(2, "0")}
              </span>{" "}
              items
            </span>
          </div>

          <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border-hairline bg-bg">
            {certificationsAndAwards.map((entry) => (
              <li
                key={`${entry.title}-${entry.date}`}
                className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
              >
                <div className="min-w-0">
                  <p className="break-words text-sm font-medium text-foreground">
                    {entry.title}
                  </p>
                  <p className="break-words text-xs text-muted">
                    {entry.issuer}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-accent">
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
