"use client";

import {
  AnimatePresence,
  LayoutGroup,
  LazyMotion,
  MotionConfig,
  domMax,
  m,
  useAnimationFrame,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { ChevronDown, Download, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";
import CenterFigure, { type SectionId } from "./CenterFigure";
import OrbitalBackground from "./OrbitalBackground";
import OrbitNode, { getMobileCardSummary } from "./OrbitNode";
import ContactPanel from "./panels/ContactPanel";
import ExperiencePanel from "./panels/ExperiencePanel";
import ProjectsPanel from "./panels/ProjectsPanel";
import ResearchPanel from "./panels/ResearchPanel";
import SkillsPanel from "./panels/SkillsPanel";
import {
  RESUME_FILENAME,
  RESUME_PATH,
  SECTIONS,
  formatIndex,
  getSection,
  getSectionIndex,
  layoutTransition,
  panelId,
  reducedFadeTransition,
} from "./sections";

const { identity } = abdullahAzherChaudhary;
/** Primary engineering subtitle without the secondary M.Phil suffix. */
const primarySubtitle = identity.headline.split(" · ")[0];

/* ------------------------------------------------------------------ */
/* Semicircle arc geometry (upper/side framing arc, 195deg -> -15deg)  */
/* ------------------------------------------------------------------ */

const BASE_ANGLES = [195, 142.5, 90, 37.5, -15] as const;
const ANGULAR_DRIFT_DEG = 2.6;
const FLOAT_Y_PX = 5.5;
const ANGULAR_RATE = 0.55;
const FLOAT_RATE = 0.92;

function getRepulsionTarget(index: number, hoveredIndex: number | null) {
  if (hoveredIndex === null) return { angleDeg: 0, radialPx: 0 };
  if (index === hoveredIndex) return { angleDeg: 0, radialPx: 8 };

  const dist = Math.abs(index - hoveredIndex);
  const angleDir = -Math.sign(index - hoveredIndex);

  if (dist === 1) return { angleDeg: angleDir * 8.5, radialPx: 10 };
  if (dist === 2) return { angleDeg: angleDir * 3.5, radialPx: 4 };
  return { angleDeg: angleDir * 1.2, radialPx: 0 };
}

/* ------------------------------------------------------------------ */
/* Media query (ONLY gates interactive desktop JS — never unmounts UI) */
/* ------------------------------------------------------------------ */

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeDesktop(onChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Stable server snapshot (`false`) matches mobile Lighthouse SSR cleanly; layout
 * responsiveness is 100% CSS (`md:*`), so hydration NEVER unmounts or remounts
 * `<CenterFigure />` or the page tree.
 */
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Root (Single persistent responsive tree — zero hydration churn)     */
/* ------------------------------------------------------------------ */

export default function OrbitingHub() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isFocused = activeSection !== null;
  const lastActiveRef = useRef<SectionId | null>(null);
  const closedByEscapeRef = useRef(false);
  const orbitButtonRefs = useRef<
    Partial<Record<SectionId, HTMLButtonElement | null>>
  >({});

  const motionTransition: Transition = prefersReducedMotion
    ? reducedFadeTransition
    : layoutTransition;

  const handlePointerClose = useCallback(() => {
    closedByEscapeRef.current = false;
    setActiveSection(null);
  }, []);

  const handleSelect = useCallback((id: SectionId) => {
    closedByEscapeRef.current = false;
    setActiveSection(id);
  }, []);

  const handleMobileToggle = useCallback((id: SectionId) => {
    closedByEscapeRef.current = false;
    setActiveSection((prev) => (prev === id ? null : id));
  }, []);

  // Escape closes the active section on desktop or mobile.
  useEffect(() => {
    if (activeSection === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closedByEscapeRef.current = true;
        setActiveSection(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection]);

  // Restore keyboard focus to the last-opened card stack when closed via Escape on desktop.
  useEffect(() => {
    if (activeSection !== null) {
      lastActiveRef.current = activeSection;
      closedByEscapeRef.current = false;
      return;
    }
    const previous = lastActiveRef.current;
    if (previous && isDesktop && closedByEscapeRef.current) {
      closedByEscapeRef.current = false;
      const timer = window.setTimeout(() => {
        orbitButtonRefs.current[previous]?.focus({ preventScroll: true });
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [activeSection, isDesktop]);

  const registerOrbitButton = useCallback(
    (id: SectionId) => (el: HTMLButtonElement | null) => {
      orbitButtonRefs.current[id] = el;
    },
    [],
  );

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig transition={motionTransition}>
        <main className="relative w-full flex-1 overflow-x-clip bg-bg">
          <OrbitalBackground focused={isFocused} />

          <LayoutGroup id="portfolio-hub">
            {/* Single unified responsive shell — zero Mount -> Unmount -> Mount on hydration */}
            <div
              className={
                isFocused
                  ? "relative z-10 min-h-dvh w-full px-3.5 pb-8 pt-12 sm:px-6 sm:pb-12 sm:pt-14 md:flex md:h-dvh md:min-h-0 md:items-stretch md:gap-6 md:overflow-hidden md:p-6 lg:gap-8 lg:p-8"
                  : "relative z-10 min-h-dvh w-full px-3.5 pb-8 pt-12 sm:px-6 sm:pb-12 sm:pt-14 md:flex md:h-dvh md:min-h-0 md:items-center md:justify-center md:overflow-hidden md:p-0"
              }
            >
              {/* Top-right Resume HUD button: compact on mobile; on desktop visible only in Hub state */}
              <div
                className={
                  isFocused
                    ? "absolute right-3.5 top-3.5 z-30 md:hidden"
                    : "absolute right-3.5 top-3.5 z-40 md:right-6 md:top-6 lg:right-8 lg:top-8"
                }
              >
                <ResumeHudButton />
              </div>

              {/* Single persistent figure + identity column (visible at opacity: 1 in initial SSR HTML) */}
              <aside
                className={
                  isFocused
                    ? "relative z-20 flex flex-col items-center overflow-visible md:h-full md:w-[30%] md:min-w-[250px] md:max-w-[350px] md:shrink-0 md:justify-center md:px-2 md:py-2"
                    : "relative z-20 flex w-full flex-col items-center justify-center overflow-visible md:pt-[16vh]"
                }
              >
                <div
                  className={
                    isFocused
                      ? "flex w-full flex-col items-center gap-3 md:gap-4"
                      : "flex flex-col items-center gap-3"
                  }
                >
                  {/* Persistent LCP hero portrait wrapper:
                      layoutDependency={activeSection} prevents forced reflows on initial mount */}
                  <m.div
                    layout={!prefersReducedMotion}
                    layoutDependency={activeSection}
                    layoutId="center-figure"
                    transition={motionTransition}
                    className={
                      isFocused
                        ? "group relative h-44 w-36 shrink-0 sm:h-48 sm:w-40 md:h-56 md:w-44"
                        : "relative h-44 w-36 shrink-0 sm:h-48 sm:w-40 md:h-64 md:w-52 lg:h-80 lg:w-64 xl:h-[22rem] xl:w-72"
                    }
                  >
                    <CenterFigure
                      size={isFocused ? "focused" : "hub"}
                      priority
                      sizes="(max-width: 639px) 144px, (max-width: 767px) 160px, (max-width: 1023px) 208px, 288px"
                      enableTilt={!isFocused && isDesktop}
                      showTelemetry={!isFocused}
                    />
                    {isFocused && (
                      <button
                        type="button"
                        onClick={handlePointerClose}
                        aria-expanded
                        aria-controls={panelId(activeSection)}
                        aria-label="Return to hub overview"
                        className="absolute inset-0 z-30 hidden cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:block"
                      >
                        <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/40 bg-bg/95 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                          Back to hub
                        </span>
                      </button>
                    )}
                  </m.div>

                  {/* Single persistent <h1> + subtitle (visible at opacity: 1 in initial SSR HTML) */}
                  <Identity
                    compact={isFocused}
                    layoutDep={activeSection}
                    transition={motionTransition}
                    reducedMotion={prefersReducedMotion}
                  />

                  {/* Desktop Focused vertical stack switcher (CSS hidden on mobile) */}
                  <div className="hidden w-full justify-center md:flex">
                    <AnimatePresence mode="popLayout">
                      {isFocused && (
                        <m.nav
                          key="focused-dock"
                          aria-label="Sections"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 14 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 1, y: 0 }
                          }
                          exit={
                            prefersReducedMotion
                              ? {
                                  opacity: 0,
                                  transition: reducedFadeTransition,
                                }
                              : {
                                  opacity: 0,
                                  y: 8,
                                  transition: {
                                    duration: 0.16,
                                    ease: "easeOut",
                                  },
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? reducedFadeTransition
                              : { ...layoutTransition, delay: 0.06 }
                          }
                          className="flex max-h-[38vh] w-full max-w-[244px] flex-col gap-2.5 overflow-y-auto px-1.5 py-1.5"
                        >
                          {SECTIONS.filter((s) => s.id !== activeSection).map(
                            (s) => (
                              <OrbitNode
                                key={s.id}
                                section={s}
                                index={getSectionIndex(s.id)}
                                variant="dock"
                                isExpanded={false}
                                layoutDep={activeSection}
                                onSelect={handleSelect}
                              />
                            ),
                          )}
                        </m.nav>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </aside>

              {/* Desktop Right-Hand Expanded Detail Panel (mounts only on desktop interaction) */}
              <AnimatePresence mode="popLayout">
                {activeSection !== null && isDesktop && (
                  <m.section
                    key={activeSection}
                    id={panelId(activeSection)}
                    role="region"
                    aria-labelledby={`panel-title-${activeSection}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: 40, scale: 0.96 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, x: 0, scale: 1 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0, transition: reducedFadeTransition }
                        : {
                            opacity: 0,
                            x: 32,
                            scale: 0.97,
                            transition: {
                              duration: 0.28,
                              ease: [0.32, 0, 0.67, 0],
                            },
                          }
                    }
                    transition={motionTransition}
                    style={{ borderRadius: 16 }}
                    className="relative z-10 hidden h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-hairline bg-surface md:flex"
                  >
                    <SectionPanelInner
                      id={activeSection}
                      onClose={handlePointerClose}
                      reducedMotion={prefersReducedMotion}
                    />
                  </m.section>
                )}
              </AnimatePresence>

              {/* Mobile Stacked Accordion Cards (pure CSS `md:hidden` — zero hydration unmount) */}
              <MobileSectionList
                active={activeSection}
                isDesktop={isDesktop}
                onToggle={handleMobileToggle}
                reducedMotion={prefersReducedMotion}
              />
            </div>

            {/* Desktop Semicircle Kinetic Stacked Cards (pure CSS `hidden md:block`,
                initial={false} keeps SSR paint immediate while staggering back on close) */}
            <div className="pointer-events-none fixed inset-0 z-20 hidden md:block">
              <AnimatePresence initial={false}>
                {!isFocused && (
                  <SemicircleDeck
                    key="semicircle-deck"
                    onSelect={handleSelect}
                    driftEnabled={isDesktop}
                    reducedMotion={prefersReducedMotion}
                    registerButton={registerOrbitButton}
                  />
                )}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}

/* ------------------------------------------------------------------ */
/* Shared compact Resume HUD button                                    */
/* ------------------------------------------------------------------ */

function ResumeHudButton() {
  return (
    <a
      href={RESUME_PATH}
      download={RESUME_FILENAME}
      className="group relative inline-flex h-8 items-center gap-1.5 rounded-full border border-accent/40 bg-surface-elevated/95 px-3 font-mono text-[11px] font-medium text-foreground transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:h-10 md:gap-2 md:px-4 md:text-xs"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full border border-accent bg-accent/15 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <Download
        aria-hidden
        className="relative size-3.5 text-accent transition-transform duration-200 group-hover:translate-y-0.5"
        strokeWidth={1.75}
      />
      <span className="relative">Resume</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop Semicircle Deck                                             */
/* ------------------------------------------------------------------ */

function SemicircleDeck({
  onSelect,
  driftEnabled,
  reducedMotion,
  registerButton,
}: {
  onSelect: (id: SectionId) => void;
  driftEnabled: boolean;
  reducedMotion: boolean;
  registerButton: (id: SectionId) => (el: HTMLButtonElement | null) => void;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);

  const posRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const elapsedRef = useRef(0);
  const blendRef = useRef(0);
  const repAnglesRef = useRef<number[]>(SECTIONS.map(() => 0));
  const repRadialsRef = useRef<number[]>(SECTIONS.map(() => 0));

  const setHovered = useCallback((index: number, active: boolean) => {
    setHoveredIndex((prev) => {
      const next = active ? index : prev === index ? null : prev;
      hoveredRef.current = next;
      return next;
    });
  }, []);

  // Snap calmly to base positions if reduced-motion is enabled.
  useEffect(() => {
    if (!reducedMotion) return;
    blendRef.current = 0;
    posRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.setProperty("--angle", `${BASE_ANGLES[i]}deg`);
      el.style.setProperty("--radial-boost", "0px");
    });
    floatRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = "translate3d(0px, 0px, 0px)";
    });
  }, [reducedMotion]);

  // Continuous GPU-only sine-wave float (inner layer) + curved macOS-dock repulsion (outer arc).
  // Runs purely on mutable refs (zero React state updates per frame) and NEVER freezes on hover.
  useAnimationFrame((_, delta) => {
    if (!driftEnabled || reducedMotion) return;

    const dt = Math.min(delta, 50) / 1000;
    elapsedRef.current += dt;
    blendRef.current = Math.min(1, blendRef.current + dt / 0.7);
    const t = elapsedRef.current;
    const blend = blendRef.current;
    const ease = 1 - Math.exp(-dt * 9.5);
    const hovered = hoveredRef.current;

    for (let i = 0; i < SECTIONS.length; i++) {
      const posEl = posRefs.current[i];
      if (posEl) {
        const target = getRepulsionTarget(i, hovered);
        repAnglesRef.current[i] +=
          (target.angleDeg - repAnglesRef.current[i]) * ease;
        repRadialsRef.current[i] +=
          (target.radialPx - repRadialsRef.current[i]) * ease;

        const angularDrift =
          ANGULAR_DRIFT_DEG * blend * Math.sin(t * ANGULAR_RATE + i * 1.35);
        const angle = BASE_ANGLES[i] + angularDrift + repAnglesRef.current[i];
        posEl.style.setProperty("--angle", `${angle.toFixed(3)}deg`);
        posEl.style.setProperty(
          "--radial-boost",
          `${repRadialsRef.current[i].toFixed(2)}px`,
        );
      }

      const floatEl = floatRefs.current[i];
      if (floatEl) {
        const floatY = FLOAT_Y_PX * blend * Math.sin(t * FLOAT_RATE + i * 1.15);
        floatEl.style.transform = `translate3d(0px, ${floatY.toFixed(2)}px, 0px)`;
      }
    }
  });

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2, ease: "easeOut" } }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none absolute inset-0"
      style={
        {
          "--rx": "clamp(248px, 30vw, 430px)",
          "--ry": "clamp(235px, 39vh, 360px)",
        } as CSSProperties
      }
    >
      {/* Exact elliptical upper semicircle guide arc passing through all 5 card centers */}
      <svg
        aria-hidden
        viewBox="-100 -100 200 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 overflow-visible opacity-40"
        style={{
          width: "calc(var(--rx) * 2)",
          height: "calc(var(--ry) * 2)",
        }}
      >
        <path
          d="M -96.59 25.88 A 100 100 0 1 1 96.59 25.88"
          fill="none"
          stroke="var(--border)"
          strokeWidth={1}
          strokeDasharray="4 8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <nav aria-label="Sections">
        {SECTIONS.map((s, i) => {
          const isCardHovered = hoveredIndex === i;
          return (
            <div
              key={s.id}
              ref={(el) => {
                posRefs.current[i] = el;
              }}
              className={`absolute left-1/2 top-[55%] ${
                isCardHovered ? "z-30" : "z-10"
              }`}
              style={
                {
                  "--angle": `${BASE_ANGLES[i]}deg`,
                  "--radial-boost": "0px",
                  transform:
                    "translate(-50%, -50%) translate(calc((var(--rx) + var(--radial-boost)) * cos(var(--angle))), calc((var(--ry) + var(--radial-boost)) * -1 * sin(var(--angle))))",
                } as CSSProperties
              }
            >
              {/* Staggered card enter / exit back into the semicircle */}
              <m.div
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.84, y: 12 }
                }
                animate={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.9,
                        transition: { duration: 0.18, ease: "easeIn" },
                      }
                }
                transition={
                  reducedMotion
                    ? reducedFadeTransition
                    : { ...layoutTransition, delay: i * 0.055 }
                }
              >
                {/* Dedicated inner floating layer isolated from outer arc & enter/exit transforms */}
                <m.div
                  ref={(el) => {
                    floatRefs.current[i] = el;
                  }}
                  className="will-change-transform"
                >
                  <OrbitNode
                    section={s}
                    index={i}
                    variant="orbit"
                    isHovered={isCardHovered}
                    isExpanded={false}
                    buttonRef={registerButton(s.id)}
                    onSelect={onSelect}
                    onActiveChange={(active) => setHovered(i, active)}
                  />
                </m.div>
              </m.div>
            </div>
          );
        })}
      </nav>
    </m.div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared Identity (renders visibly at opacity: 1 in SSR HTML)         */
/* ------------------------------------------------------------------ */

function Identity({
  compact = false,
  layoutDep,
  transition,
  reducedMotion,
}: {
  compact?: boolean;
  layoutDep: SectionId | null;
  transition: Transition;
  reducedMotion: boolean;
}) {
  return (
    <m.div
      layout={reducedMotion ? false : "position"}
      layoutDependency={layoutDep}
      transition={transition}
      className={`flex flex-col items-center gap-1.5 text-center ${
        compact ? "max-w-sm md:max-w-[16rem]" : "max-w-sm md:max-w-md"
      }`}
    >
      <h1
        className={`break-words font-display font-bold tracking-tight text-foreground ${
          compact
            ? "text-xl leading-snug md:text-lg"
            : "text-xl leading-snug md:text-2xl md:leading-tight"
        }`}
      >
        {identity.fullName}
      </h1>
      <p
        className={`text-muted ${
          compact
            ? "text-xs leading-relaxed sm:text-sm md:text-xs"
            : "text-xs leading-relaxed sm:text-sm md:whitespace-nowrap md:leading-normal"
        }`}
      >
        {primarySubtitle}
      </p>
    </m.div>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop Section Panel Body                                          */
/* ------------------------------------------------------------------ */

function SectionPanelInner({
  id,
  onClose,
  reducedMotion,
}: {
  id: SectionId;
  onClose: () => void;
  reducedMotion: boolean;
}) {
  const section = getSection(id);
  const Icon = section.icon;
  const domId = panelId(id);
  const titleId = `panel-title-${id}`;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-surface-elevated/50 px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-mono text-xs font-medium text-accent">
            {formatIndex(getSectionIndex(id))}
          </span>
          <Icon aria-hidden className="size-4 text-accent" strokeWidth={1.6} />
          <h2
            id={titleId}
            className="truncate font-display text-lg font-bold tracking-tight text-foreground"
          >
            {section.label}
          </h2>
        </div>
        <div className="flex items-center gap-2.5">
          <kbd className="hidden rounded border-hairline bg-surface-elevated px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-muted sm:inline-block">
            ESC
          </kbd>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-expanded
            aria-controls={domId}
            aria-label={`Close ${section.label} section`}
            className="group relative flex size-9 cursor-pointer items-center justify-center rounded-full border-hairline bg-surface-elevated transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full border border-accent/60 bg-accent/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <X
              aria-hidden
              className="relative size-4 text-foreground transition-opacity duration-200 group-hover:text-accent"
              strokeWidth={1.6}
            />
          </button>
        </div>
      </header>

      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0.18 : 0.28,
          delay: reducedMotion ? 0 : 0.1,
        }}
        className="min-h-0 flex-1 overflow-y-auto px-6 py-6"
      >
        <PanelContent id={id} />
      </m.div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile Section Accordion List (< 768px via CSS `md:hidden`)         */
/* ------------------------------------------------------------------ */

function MobileSectionList({
  active,
  isDesktop,
  onToggle,
  reducedMotion,
}: {
  active: SectionId | null;
  isDesktop: boolean;
  onToggle: (id: SectionId) => void;
  reducedMotion: boolean;
}) {
  const itemRefs = useRef<Partial<Record<SectionId, HTMLLIElement | null>>>({});

  // Keep newly opened mobile section header smoothly visible in viewport when switching cards.
  useEffect(() => {
    if (!active || isDesktop) return;
    const el = itemRefs.current[active];
    if (!el) return;
    const timer = window.setTimeout(() => {
      el.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [active, isDesktop, reducedMotion]);

  return (
    <nav aria-label="Sections" className="mt-5 md:hidden">
      <ul className="flex flex-col gap-3">
        {SECTIONS.map((s, i) => {
          const open = active === s.id && !isDesktop;
          const Icon = s.icon;
          const buttonId = `mobile-trigger-${s.id}`;
          const bodyId = `mobile-section-${s.id}`;
          const summary = getMobileCardSummary(s.id);
          return (
            <m.li
              key={s.id}
              ref={(el) => {
                itemRefs.current[s.id] = el;
              }}
              layout={reducedMotion ? false : "position"}
              layoutDependency={active}
              className="relative"
            >
              {!open && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-2 -bottom-1 top-1.5 rounded-2xl border border-border/75 bg-bg"
                />
              )}
              {/* overflow-clip keeps rounded corners while allowing sticky collapse header when open */}
              <div
                className={`relative overflow-clip rounded-2xl border bg-surface ${
                  open ? "border-accent/55" : "border-border"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={bodyId}
                  onClick={() => onToggle(s.id)}
                  className={`group flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:gap-3 sm:px-4 sm:py-3.5 ${
                    open
                      ? "sticky top-0 z-20 rounded-t-2xl border-b border-border bg-surface"
                      : "relative rounded-2xl"
                  }`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-surface-elevated opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100"
                  />
                  <span className="relative font-mono text-[11px] font-medium text-accent">
                    {formatIndex(i)}
                  </span>
                  <Icon
                    aria-hidden
                    className={`relative size-4 shrink-0 ${
                      open ? "text-accent" : "text-muted"
                    }`}
                    strokeWidth={1.6}
                  />
                  <span className="relative min-w-0 flex-1">
                    <span className="block truncate font-display text-sm font-bold tracking-tight text-foreground">
                      {s.label}
                    </span>
                    {!open && summary && (
                      <span className="mt-0.5 block truncate font-mono text-[10px] text-muted">
                        {summary}
                      </span>
                    )}
                  </span>
                  <span className="relative inline-flex shrink-0 items-center gap-1.5">
                    {open && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Close
                      </span>
                    )}
                    <m.span
                      initial={false}
                      animate={{ rotate: open ? 180 : 0 }}
                      transition={{ duration: 0.22 }}
                      className={open ? "text-accent" : "text-muted"}
                    >
                      <ChevronDown
                        aria-hidden
                        className="size-4"
                        strokeWidth={1.6}
                      />
                    </m.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <m.div
                      id={bodyId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 1, height: "auto" }
                      }
                      exit={
                        reducedMotion
                          ? { opacity: 0, transition: reducedFadeTransition }
                          : {
                              opacity: 0,
                              height: 0,
                              transition: { duration: 0.2, ease: "easeInOut" },
                            }
                      }
                      transition={
                        reducedMotion
                          ? reducedFadeTransition
                          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="overflow-hidden"
                    >
                      <div className="px-3 py-3.5 sm:px-4 sm:py-5">
                        <PanelContent id={s.id} />
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </m.li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Active panel router                                                 */
/* ------------------------------------------------------------------ */

function PanelContent({ id }: { id: SectionId }) {
  switch (id) {
    case "projects":
      return <ProjectsPanel />;
    case "experience":
      return <ExperiencePanel />;
    case "research":
      return <ResearchPanel />;
    case "skills":
      return <SkillsPanel />;
    case "contact":
      return <ContactPanel />;
  }
}
