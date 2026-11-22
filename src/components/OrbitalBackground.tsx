"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type OrbitalBackgroundProps = {
  /** Shifts the orbital topography origin subtly left in desktop Focused State. */
  focused?: boolean;
};

type RingConfig = {
  /** Radius multiplier relative to `min(width, height)`. */
  radiusRatio: number;
  /** Ambient rotation speed in rad/s (positive = CW, negative = CCW). */
  speed: number;
  /** Parallax depth factor relative to smoothed cursor offset. */
  parallax: number;
  /** Subtle harmonic topographic deformation amplitude. */
  wobble: number;
  /** Harmonic lobe count for topographic contour. */
  lobes: number;
  /** Stroke opacity for the primary contour ring. */
  alpha: number;
  /** Accent arc segments (start offset & length in radians). */
  arcs: readonly { offset: number; span: number; accent?: boolean }[];
  /** Optional radial degree tick frequency (degrees between ticks). */
  tickStepDeg?: number;
};

const RINGS: readonly RingConfig[] = [
  {
    radiusRatio: 0.19,
    speed: 0.052,
    parallax: 0.35,
    wobble: 1.4,
    lobes: 3,
    alpha: 0.09,
    arcs: [
      { offset: 0.3, span: 0.9, accent: true },
      { offset: 3.5, span: 1.1 },
    ],
  },
  {
    radiusRatio: 0.28,
    speed: -0.036,
    parallax: 0.55,
    wobble: 2.2,
    lobes: 4,
    alpha: 0.075,
    arcs: [
      { offset: 1.1, span: 1.3 },
      { offset: 4.4, span: 0.85, accent: true },
    ],
    tickStepDeg: 10,
  },
  {
    radiusRatio: 0.38,
    speed: 0.025,
    parallax: 0.8,
    wobble: 3.1,
    lobes: 5,
    alpha: 0.065,
    arcs: [
      { offset: 0.6, span: 0.75, accent: true },
      { offset: 2.7, span: 1.25 },
      { offset: 5.1, span: 0.65 },
    ],
  },
  {
    radiusRatio: 0.49,
    speed: -0.019,
    parallax: 1.05,
    wobble: 3.8,
    lobes: 3,
    alpha: 0.055,
    arcs: [
      { offset: 1.9, span: 1.15 },
      { offset: 4.8, span: 0.6, accent: true },
    ],
    tickStepDeg: 5,
  },
  {
    radiusRatio: 0.62,
    speed: 0.013,
    parallax: 1.3,
    wobble: 4.6,
    lobes: 4,
    alpha: 0.04,
    arcs: [
      { offset: 0.1, span: 0.95 },
      { offset: 3.2, span: 1.05 },
    ],
  },
];

function hexToRgb(
  color: string,
  fallback: [number, number, number],
): [number, number, number] {
  const trimmed = color.trim();
  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    if (hex.length === 6) {
      const n = Number.parseInt(hex, 16);
      if (!Number.isNaN(n)) {
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
    }
  }
  const match = trimmed.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (match) {
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }
  return fallback;
}

export default function OrbitalBackground({
  focused = false,
}: OrbitalBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const focusedRef = useRef(focused);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Mutable animation state stored in ref (never triggers React re-renders).
  const simRef = useRef({
    targetMouseX: 0,
    targetMouseY: 0,
    smoothMouseX: 0,
    smoothMouseY: 0,
    velX: 0,
    velY: 0,
    smoothVel: 0,
    originX: 0,
    originY: 0,
    angles: RINGS.map(() => 0),
  });

  useEffect(() => {
    focusedRef.current = focused;
  }, [focused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const styles = window.getComputedStyle(document.documentElement);
    const accentRgb = hexToRgb(styles.getPropertyValue("--accent"), [
      206, 255, 26,
    ]);
    const boneRgb = hexToRgb(styles.getPropertyValue("--text-primary"), [
      245, 242, 235,
    ]);
    const accentRgba = (a: number) =>
      `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${a})`;
    const boneRgba = (a: number) =>
      `rgba(${boneRgb[0]}, ${boneRgb[1]}, ${boneRgb[2]}, ${a})`;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const state = simRef.current;
    state.targetMouseX = width * 0.5;
    state.targetMouseY = height * 0.46;
    state.smoothMouseX = width * 0.5;
    state.smoothMouseY = height * 0.46;
    state.originX =
      width >= 768 && focusedRef.current ? width * 0.175 : width * 0.5;
    state.originY =
      width >= 768
        ? focusedRef.current
          ? height * 0.48
          : height * 0.54
        : height * 0.24;

    const moveSpotlight = (x: number, y: number) => {
      const el = spotlightRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const drawFrame = (
      warpAmount: number,
      cursorNx: number,
      cursorNy: number,
    ) => {
      ctx.clearRect(0, 0, width, height);

      const baseDim = Math.min(width, height);
      const maxShift = Math.min(width * 0.025, 24);
      const cx = state.originX;
      const cy = state.originY;

      // Subtle architectural cross-axis hairlines (single stroke call)
      const innerGap = Math.max(baseDim * 0.13, 88);
      const outerReach = baseDim * 0.68;
      ctx.strokeStyle = boneRgba(0.045);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - outerReach, cy);
      ctx.lineTo(cx - innerGap, cy);
      ctx.moveTo(cx + innerGap, cy);
      ctx.lineTo(cx + outerReach, cy);
      ctx.moveTo(cx, cy - outerReach);
      ctx.lineTo(cx, cy - innerGap);
      ctx.moveTo(cx, cy + innerGap);
      ctx.lineTo(cx, cy + outerReach);
      ctx.stroke();

      const steps = 96;
      const twoPi = Math.PI * 2;
      const degToRad = Math.PI / 180;

      for (let rIdx = 0; rIdx < RINGS.length; rIdx++) {
        const ring = RINGS[rIdx];
        const radius = baseDim * ring.radiusRatio;
        const rot = state.angles[rIdx];
        const rx = cx + cursorNx * maxShift * ring.parallax;
        const ry = cy + cursorNy * maxShift * ring.parallax;
        const wobbleAmp = ring.wobble * (0.45 + warpAmount * 2.4);

        // Primary topographic contour ring
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * twoPi;
          const deform =
            wobbleAmp * Math.sin(theta * ring.lobes + rot * 2.2) +
            wobbleAmp * 0.45 * Math.cos(theta * (ring.lobes + 2) - rot * 1.4);
          const rr = radius + deform;
          const px = rx + Math.cos(theta) * rr;
          const py = ry + Math.sin(theta) * rr;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = boneRgba(ring.alpha);
        ctx.lineWidth = 1;
        ctx.stroke();

        // Counter-rotating broken orbital arcs
        for (let aIdx = 0; aIdx < ring.arcs.length; aIdx++) {
          const arc = ring.arcs[aIdx];
          const start = rot + arc.offset;
          const end = start + arc.span;
          ctx.beginPath();
          ctx.arc(rx, ry, radius, start, end);
          ctx.strokeStyle = arc.accent
            ? accentRgba(0.2 + warpAmount * 0.18)
            : boneRgba(0.14 + warpAmount * 0.08);
          ctx.lineWidth = arc.accent ? 1.35 : 1;
          ctx.stroke();
        }

        // Batched radial degree ticks (3 stroke calls total per ticked ring instead of 72)
        if (ring.tickStepDeg) {
          const stepDeg = ring.tickStepDeg;
          const tickCount = Math.floor(360 / stepDeg);
          const rotOffset = rot * 0.35;

          // Minor ticks
          ctx.beginPath();
          for (let t = 0; t < tickCount; t++) {
            const deg = t * stepDeg;
            if (deg % 30 === 0) continue;
            const angle = deg * degToRad + rotOffset;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            ctx.moveTo(rx + cos * (radius - 1.5), ry + sin * (radius - 1.5));
            ctx.lineTo(rx + cos * (radius + 1.5), ry + sin * (radius + 1.5));
          }
          ctx.strokeStyle = boneRgba(0.06);
          ctx.lineWidth = 1;
          ctx.stroke();

          // Major 30-degree ticks
          ctx.beginPath();
          for (let deg = 0; deg < 360; deg += 30) {
            if (deg % 90 === 0) continue;
            const angle = deg * degToRad + rotOffset;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            ctx.moveTo(rx + cos * (radius - 3), ry + sin * (radius - 3));
            ctx.lineTo(rx + cos * (radius + 3), ry + sin * (radius + 3));
          }
          ctx.strokeStyle = boneRgba(0.15);
          ctx.lineWidth = 1;
          ctx.stroke();

          // Cardinal 90-degree accent ticks
          ctx.beginPath();
          for (let deg = 0; deg < 360; deg += 90) {
            const angle = deg * degToRad + rotOffset;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            ctx.moveTo(rx + cos * (radius - 4.5), ry + sin * (radius - 4.5));
            ctx.lineTo(rx + cos * (radius + 4.5), ry + sin * (radius + 4.5));
          }
          ctx.strokeStyle = accentRgba(0.28);
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }
    };

    // Static minimal fallback under prefers-reduced-motion
    if (prefersReducedMotion) {
      moveSpotlight(width * 0.5, height * 0.45);
      drawFrame(0, 0, 0);

      const handleReducedResize = () => {
        resize();
        state.originX =
          width >= 768 && focusedRef.current ? width * 0.175 : width * 0.5;
        state.originY =
          width >= 768
            ? focusedRef.current
              ? height * 0.48
              : height * 0.54
            : height * 0.24;
        moveSpotlight(width * 0.5, height * 0.45);
        drawFrame(0, 0, 0);
      };

      window.addEventListener("resize", handleReducedResize, { passive: true });
      return () => window.removeEventListener("resize", handleReducedResize);
    }

    const handleMouseMove = (event: MouseEvent) => {
      state.targetMouseX = event.clientX;
      state.targetMouseY = event.clientY;
    };

    const handleMouseLeave = () => {
      state.targetMouseX = width * 0.5;
      state.targetMouseY = height * 0.46;
    };

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Exponential smoothing for cursor position & velocity
      const posEase = 1 - Math.exp(-dt * 7.5);
      const prevX = state.smoothMouseX;
      const prevY = state.smoothMouseY;
      state.smoothMouseX += (state.targetMouseX - state.smoothMouseX) * posEase;
      state.smoothMouseY += (state.targetMouseY - state.smoothMouseY) * posEase;

      const invDt = dt > 0.001 ? 1 / dt : 60;
      const instantVx = (state.smoothMouseX - prevX) * invDt;
      const instantVy = (state.smoothMouseY - prevY) * invDt;
      const velEase = 1 - Math.exp(-dt * 9);
      state.velX += (instantVx - state.velX) * velEase;
      state.velY += (instantVy - state.velY) * velEase;

      const rawSpeed = Math.hypot(state.velX, state.velY);
      const normalizedVel = Math.min(rawSpeed / 1400, 1);
      state.smoothVel +=
        (normalizedVel - state.smoothVel) * (1 - Math.exp(-dt * 5.5));

      // Smoothly track figure origin between Hub (semicircle center) and Focused (left column)
      const targetOriginX =
        width >= 768 && focusedRef.current ? width * 0.175 : width * 0.5;
      const targetOriginY =
        width >= 768
          ? focusedRef.current
            ? height * 0.48
            : height * 0.54
          : height * 0.24;
      const originEase = 1 - Math.exp(-dt * 5);
      state.originX += (targetOriginX - state.originX) * originEase;
      state.originY += (targetOriginY - state.originY) * originEase;

      // Advance ring angles (ambient speed + gentle cursor velocity surge)
      const velocityBoost = 1 + state.smoothVel * 2.8;
      for (let i = 0; i < RINGS.length; i++) {
        state.angles[i] += RINGS[i].speed * velocityBoost * dt;
      }

      const cursorNx =
        width > 0
          ? Math.max(-1, Math.min(1, (state.smoothMouseX / width) * 2 - 1))
          : 0;
      const cursorNy =
        height > 0
          ? Math.max(-1, Math.min(1, (state.smoothMouseY / height) * 2 - 1))
          : 0;

      moveSpotlight(state.smoothMouseX, state.smoothMouseY);
      drawFrame(state.smoothVel, cursorNx, cursorNy);

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== 0 || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const handleResize = () => {
      resize();
      if (state.smoothMouseX > width) state.smoothMouseX = width * 0.5;
      if (state.smoothMouseY > height) state.smoothMouseY = height * 0.46;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize, { passive: true });

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* GPU-composited cursor spotlight: fixed-size static radial gradient shifted
          purely via translate3d (zero CSS background repaints per frame). */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute -left-[340px] -top-[340px] h-[680px] w-[680px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--accent) 8.5%, transparent) 0%, color-mix(in srgb, var(--accent) 3%, transparent) 34%, rgba(245, 242, 235, 0.025) 54%, transparent 72%)",
        }}
      />

      {/* Concentric orbital topography canvas (DPR <= 1.5, zero SVG noise filter) */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
