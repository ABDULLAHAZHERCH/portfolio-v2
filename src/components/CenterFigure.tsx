"use client";

import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";

/** Navigable portfolio sections - drives `activeSection: SectionId | null`. */
export type SectionId =
  | "projects"
  | "experience"
  | "research"
  | "skills"
  | "contact";

export type CenterFigureSize = "hub" | "focused";

type CenterFigureProps = {
  /** Image path; defaults to `identity.portrait` from the data file. */
  src?: string;
  /** Accessible label; defaults to `identity.fullName` from the data file. */
  alt?: string;
  /** Explicit non-zero responsive dimensions per layout state (never collapses to 0px). */
  size?: CenterFigureSize;
  /** Preload the hero cutout portrait via `next/image`. */
  priority?: boolean;
  /** Responsive `sizes` hint for `next/image`. */
  sizes?: string;
  /** Enable mouse-driven 3-layer parallax & 3D tilt (max 7deg, gated by reduced motion). */
  enableTilt?: boolean;
  /** Show minimal foreground telemetry accent and live availability dot on desktop. */
  showTelemetry?: boolean;
  className?: string;
};

const { identity } = abdullahAzherChaudhary;

/** Max 3D cursor tilt angle in degrees along either axis. */
const MAX_TILT_DEG = 7;

const POINTER_SPRING = {
  stiffness: 145,
  damping: 20,
  mass: 0.65,
} as const;

const HOVER_SPRING = {
  stiffness: 195,
  damping: 22,
} as const;

/**
 * Explicit non-zero dimensions at every breakpoint so the single persistent
 * `<Image fill />` never sees `height: 0` on mobile, desktop, Hub, or Focused states.
 */
const SIZE_CLASSES: Record<CenterFigureSize, string> = {
  hub: "w-36 h-44 sm:w-40 sm:h-48 md:w-52 md:h-64 lg:w-64 lg:h-80 xl:w-72 xl:h-[22rem]",
  focused: "w-36 h-44 sm:w-40 sm:h-48 md:w-44 md:h-56",
};

/**
 * Bottom-only vertical fade mask applied strictly on a static inner wrapper
 * (never on a layout-transitioning or filter-animated element).
 */
const BOTTOM_FADE_MASK: CSSProperties = {
  maskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
  WebkitMaskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
};

export default function CenterFigure({
  src = identity.portrait,
  alt = identity.fullName,
  size = "hub",
  priority = true,
  sizes = "(max-width: 639px) 144px, (max-width: 767px) 160px, (max-width: 1023px) 208px, 288px",
  enableTilt = false,
  showTelemetry = true,
  className = "",
}: CenterFigureProps) {
  // Fallback silhouette shown only if the portrait fails to load.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showSilhouette = failedSrc === src;

  const prefersReducedMotion = Boolean(useReducedMotion());

  // MotionValues drive all 3 depth layers with zero React state re-renders on mousemove.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const hoverRaw = useMotionValue(0);

  const smoothX = useSpring(pointerX, POINTER_SPRING);
  const smoothY = useSpring(pointerY, POINTER_SPRING);
  const smoothHover = useSpring(hoverRaw, HOVER_SPRING);

  // LAYER 1 (BACK): Rim-light aura + dashed ring behind cutout (GPU transform & opacity only)
  const backX = useTransform(smoothX, [-1, 1], [16, -16]);
  const backY = useTransform(smoothY, [-1, 1], [12, -12]);
  const haloOpacity = useTransform(smoothHover, [0, 1], [0.7, 1]);
  const haloScale = useTransform(smoothHover, [0, 1], [1, 1.1]);

  // LAYER 2 (MID): Inner tilt + hover lift wrapper (isolated from outer layout transitions)
  const rotateX = useTransform(smoothY, [-1, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]);
  const rotateY = useTransform(smoothX, [-1, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]);
  const midX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const midParallaxY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const midLiftY = useTransform(smoothHover, [0, 1], [0, -7]);
  const midY = useTransform(
    [midParallaxY, midLiftY],
    ([py, ly]: number[]) => py + ly,
  );
  const midHoverScale = useTransform(smoothHover, [0, 1], [1, 1.03]);

  // LAYER 3 (FRONT): Higher-speed foreground parallax for true 3-plane depth
  const frontX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const frontParallaxY = useTransform(smoothY, [-1, 1], [-13, 13]);
  const frontY = useTransform(
    [frontParallaxY, midLiftY],
    ([py, ly]: number[]) => py + ly * 0.6,
  );
  const telemetryOpacity = useTransform(smoothHover, [0, 1], [0.55, 1]);

  useEffect(() => {
    if (prefersReducedMotion) {
      pointerX.jump(0);
      pointerY.jump(0);
      hoverRaw.jump(0);
      return;
    }

    if (!enableTilt) {
      pointerX.set(0);
      pointerY.set(0);
      hoverRaw.set(0);
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      const nx = Math.max(-1, Math.min(1, (event.clientX / width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, (event.clientY / height) * 2 - 1));
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const resetPointer = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", resetPointer);
    window.addEventListener("blur", resetPointer);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
      resetPointer();
    };
  }, [enableTilt, prefersReducedMotion, pointerX, pointerY, hoverRaw]);

  const handleMouseEnter = useCallback(() => {
    if (!prefersReducedMotion && enableTilt) hoverRaw.set(1);
  }, [prefersReducedMotion, enableTilt, hoverRaw]);

  const handleMouseLeave = useCallback(() => {
    hoverRaw.set(0);
  }, [hoverRaw]);

  const markImageFailed = useCallback(() => setFailedSrc(src), [src]);

  const checkAlreadyFailed = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth === 0) markImageFailed();
    },
    [markImageFailed],
  );

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {/* LAYER 1 (BACK): Pure GPU-translated studio rim-light aura + rotating dashed ring */}
      <m.div
        aria-hidden
        style={{
          x: backX,
          y: backY,
          scale: haloScale,
          opacity: haloOpacity,
        }}
        className="pointer-events-none absolute -inset-[14%] will-change-transform"
      >
        <div
          className="absolute inset-0 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse 58% 54% at 50% 42%, color-mix(in srgb, var(--accent) 22%, transparent) 0%, rgba(245, 242, 235, 0.08) 44%, transparent 74%)",
          }}
        />
        <div className="absolute left-1/2 top-[43%] aspect-square w-[94%] -translate-x-1/2 -translate-y-1/2">
          <svg
            viewBox="0 0 260 260"
            className="animate-orbit-spin h-full w-full will-change-transform"
          >
            <circle
              cx={130}
              cy={130}
              r={118}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity={0.3}
              strokeWidth={1}
              strokeDasharray="3 9"
            />
            <circle
              cx={130}
              cy={130}
              r={104}
              fill="none"
              stroke="var(--text-primary)"
              strokeOpacity={0.13}
              strokeWidth={0.85}
              strokeDasharray="48 160"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </m.div>

      {/* LAYER 2 (MID): Dedicated inner tilt/hover wrapper — renders visibly at opacity: 1 in SSR HTML */}
      <m.div
        style={{
          transformPerspective: 950,
          rotateX,
          rotateY,
          x: midX,
          y: midY,
          scale: midHoverScale,
        }}
        className="absolute inset-0 z-10 h-full w-full will-change-transform"
      >
        {/* Continuous idle breathing wrapper (initial={false} keeps SSR paint instant) */}
        <m.div
          initial={false}
          animate={
            prefersReducedMotion ? undefined : { scale: [1, 1.015, 1] }
          }
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 h-full w-full origin-bottom will-change-transform"
        >
          {/* Static inner wrapper: holds bottom-only fade mask & relative box for eager LCP <Image fill /> */}
          <div style={BOTTOM_FADE_MASK} className="relative h-full w-full">
            {showSilhouette ? (
              <SilhouetteFallback label={alt} />
            ) : (
              <Image
                ref={checkAlreadyFailed}
                src={src}
                alt={alt}
                fill
                priority={priority}
                fetchPriority="high"
                loading="eager"
                sizes={sizes}
                draggable={false}
                onError={markImageFailed}
                className="object-contain object-bottom"
              />
            )}
          </div>
        </m.div>
      </m.div>

      {/* LAYER 3 (FRONT): Desktop-only telemetry accents gated via CSS (zero hydration DOM churn) */}
      {showTelemetry && (
        <m.div
          aria-hidden
          style={{
            x: frontX,
            y: frontY,
            opacity: telemetryOpacity,
          }}
          className="pointer-events-none absolute -inset-[4%] z-20 hidden will-change-transform md:block"
        >
          <span className="absolute left-[2%] top-[5%] h-[5.5%] min-h-3 w-[6.5%] min-w-3 border-l border-t border-accent/70" />
          <span className="absolute bottom-[10%] right-[2%] h-[5.5%] min-h-3 w-[6.5%] min-w-3 border-b border-r border-accent/70" />

          <span className="absolute right-[3%] top-[6%] flex size-2.5 items-center justify-center">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
        </m.div>
      )}
    </div>
  );
}

/** Crisp silhouette fallback shown only if the portrait image is unavailable. */
function SilhouetteFallback({ label }: { label: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMax meet"
      className="absolute inset-0 h-full w-full"
    >
      <g
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      >
        <path d="M30 400 C30 318 84 276 150 276 C216 276 270 318 270 400 Z" />
        <path d="M128 228 L172 228 L176 282 C160 292 140 292 124 282 Z" />
        <ellipse cx={150} cy={170} rx={58} ry={70} />
      </g>
    </svg>
  );
}
