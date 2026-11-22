import {
  BrainCircuit,
  Briefcase,
  FolderGit2,
  Layers,
  Mail,
  type LucideIcon,
} from "lucide-react";
import type { Transition } from "motion/react";
import type { SectionId } from "./CenterFigure";

export type SectionMeta = {
  id: SectionId;
  /** Navigation label (UI chrome, not portfolio copy). */
  label: string;
  icon: LucideIcon;
};

/** Exact resume PDF path verified in `public/resume/`. */
export const RESUME_FILENAME = "Abdullah_Azher_Chaudhary_Resume.pdf";
export const RESUME_PATH = `/resume/${RESUME_FILENAME}`;

/** Ordered navigation sections - order defines semicircle arc position and index numbers. */
export const SECTIONS: readonly SectionMeta[] = [
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "research", label: "AI & Research", icon: BrainCircuit },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "contact", label: "Contact", icon: Mail },
];

export function getSectionIndex(id: SectionId): number {
  return SECTIONS.findIndex((s) => s.id === id);
}

export function getSection(id: SectionId): SectionMeta {
  return SECTIONS[getSectionIndex(id)];
}

/** Two-digit mono index, e.g. "01". */
export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/** Deterministic DOM id for a desktop section panel (used by `aria-controls`). */
export function panelId(id: SectionId): string {
  return `section-panel-${id}`;
}

/** Deliberate, fluid spring for layout & panel motion (~420-520ms settle, zero snap). */
export const layoutTransition: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 0.9,
};

/** Clean 200ms crossfade used when `prefers-reduced-motion` is enabled. */
export const reducedFadeTransition: Transition = {
  duration: 0.2,
  ease: "easeOut",
};
