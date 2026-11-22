# AGENTS.md — Portfolio v2 (Orbiting Hub)

## Project Overview
A lightweight, high-contrast, minimalist developer portfolio for Abdullah Azher Chaudhary.
Core UX: A central figure surrounded by orbiting navigation nodes. Clicking any node smoothly slides the figure to the left and expands the selected section into a focused reading panel on the right.

## Strict Tech Stack & Performance Rules
- **Framework:** Next.js (App Router, TypeScript), Tailwind CSS, `motion` (Framer Motion), `lucide-react`.
- **No Heavy 3D:** Do NOT install or use `three`, `@react-three/fiber`, WebGL, or heavy canvas libraries.
- **60fps GPU-Only Animations:** Animate only `transform` and `opacity` (and Framer Motion `layout` / `layoutId`). Never animate `top`, `left`, `width`, or `height` via raw CSS keyframes.
- **Reduced Motion:** Respect `prefers-reduced-motion` (disable idle orbital drift and parallax when enabled).
- **Bundle Discipline:** Keep the initial page load lightweight; use `next/image` with `.avif` / `.webp` for the central portrait.

## Visual Design System
- **Theme:** Dark, minimalist, high-contrast flat UI.
  - Background: `#09090B` (zinc-950)
  - Surface / Cards: `#111113` with crisp `1px solid rgba(255,255,255,0.1)` borders
  - Primary Text: `#FAFAFA` | Secondary Text: `#A1A1AA`
  - Accent: Clean monochrome white (`#FFFFFF`) or a single restrained electric accent (`#38BDF8` or `#E4E4E7`) — NO generic purple/pink gradients, NO heavy neon drop-shadows, NO glassmorphism clutter.
- **Typography:** Clean geometric sans-serif (`Inter` or `Geist`) paired with `JetBrains Mono` / `Geist Mono` for metadata, dates, and tech pills.
- **Anti-Cliché Rules:**
  - Never use skill percentage bars (e.g., "React 85%"). Use clean grouped tech pills tied to real work.
  - Keep copy concise, engineering-focused, and scannable.

## Interaction State Machine
The app has two primary desktop states managed by a single `activeSection: SectionId | null` state:

1. **Hub State (`activeSection === null`):**
   - Central figure sits dead-center with subtle mouse-driven 3D tilt (`rotateX`/`rotateY`, max 6deg).
   - 5 nodes (**Projects**, **Experience**, **AI & Research**, **Skills**, **Contact**) are positioned radially around the figure with a slow, subtle orbital drift that **pauses on hover**.
2. **Focused State (`activeSection !== null`):**
   - Central figure smoothly transitions (`layout`) to the left column (~30% width) and scales down slightly.
   - Clicked node morphs (`layoutId`) into a scrollable right-hand detail panel (~70% width).
   - Remaining 4 nodes collapse into a compact vertical pill dock beneath/beside the figure for 1-click section switching.
   - Pressing `Escape` or clicking the central figure / close button returns smoothly to the Hub State.
3. **Mobile (`< 768px`):**
   - Skip the radial orbit. Render a compact header with the portrait at top, followed by clean expandable/tabbed section cards.

## Content Architecture
- **Single Source of Truth:** All bio, projects, experience, education, skills, and contact links MUST live in `src/data/portfolio.ts`. Never hardcode portfolio text inside UI components.