# Portfolio v2 — Architecture & Anti-Hallucination Build Roadmap

## 1. Exact Desired State

A lightweight, 60fps, high-contrast dark minimalist portfolio for **Abdullah Azher Chaudhary** built with **Next.js (App Router, TypeScript), Tailwind CSS, `motion` (Framer Motion), and `lucide-react`**.

### Core Interaction Model (No Heavy 3D / No Three.js)
The entire desktop experience is driven by a single state variable: `activeSection: SectionId | null`.

1. **Hub State (`activeSection === null` — Default)**
   - **Center:** A clean, background-removed studio portrait of Abdullah (`/portrait.avif`, natural features preserved) sits dead-center on a `#09090B` canvas with a subtle mouse-driven 3D tilt (`rotateX`/`rotateY`, capped at `6deg`).
   - **Orbit:** 5 minimalist interactive nodes (**Projects**, **Experience**, **AI & Research**, **Skills**, **Contact**) sit radially around the center figure with a slow, subtle orbital drift that **pauses immediately on hover**.
2. **Focused State (`activeSection !== null` — On Click)**
   - **Left Column (~30% width):** The central figure smoothly slides left and scales down slightly via Framer Motion `layout`.
   - **Right Column (~70% width):** The clicked node morphs (`layoutId`) into a clean, scrollable content panel with crisp `1px` borders.
   - **Dock:** The remaining 4 nodes collapse into a compact vertical pill switcher beneath/beside the figure for 1-click section switching.
   - **Exit:** Pressing `Escape`, clicking the close button, or clicking the figure smoothly returns everything to the centered Hub State.
3. **Mobile State (`< 768px`)**
   - No radial orbit. Renders a compact top header with the portrait, name, and headline, followed by clean expandable/tabbed section cards with zero horizontal overflow.

### Visual & Performance Guardrails
- **Palette:** Background `#09090B`, surface `#111113`, borders `rgba(255,255,255,0.1)`, primary text `#FAFAFA`, secondary text `#A1A1AA`. Monochrome high-contrast aesthetic — **no purple/pink gradients, no neon glow spam, no glassmorphism clutter**.
- **Typography:** `Geist` / `Inter` for UI + `Geist Mono` / `JetBrains Mono` for metadata, dates, and tech pills.
- **No Skill Bars:** Never render percentage progress bars (e.g., "React 85%"). Use clean grouped tech pills.
- **GPU-Only Motion:** Animate only `transform`, `opacity`, and Framer Motion `layout` / `layoutId`. Respect `prefers-reduced-motion`.
- **Single Source of Truth:** Every piece of personal data, bio, project, experience, education, skill, and link MUST be imported from `data/abdullah_azher_chaudhary.data.ts`. **Never hardcode or invent portfolio copy.**

---

## 2. Target File Structure

```text
/
├── data/
│   └── abdullah_azher_chaudhary.data.ts   # SINGLE SOURCE OF TRUTH (already exists)
├── public/
│   └── portrait.avif                      # Background-removed portrait
├── src/
│   ├── app/
│   │   ├── layout.tsx                     # Fonts, metadata, dark theme root
│   │   ├── page.tsx                       # Main OrbitingHub container
│   │   └── globals.css                    # Design tokens & reduced-motion rules
│   └── components/
│       ├── OrbitingHub.tsx                # State machine (Hub vs. Focused vs. Mobile)
│       ├── CenterFigure.tsx               # Portrait + mouse-parallax tilt + fallback
│       ├── OrbitNode.tsx                  # Radial node + docked pill morphing
│       └── panels/
│           ├── ProjectsPanel.tsx
│           ├── ExperiencePanel.tsx
│           ├── ResearchPanel.tsx
│           ├── SkillsPanel.tsx
│           └── ContactPanel.tsx
├── AGENTS.md
└── ROADMAP.md