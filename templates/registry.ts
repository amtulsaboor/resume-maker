import type { ComponentType } from "react";
import type { TemplateProps } from "./types";
import ClassicLayout from "./engine/ClassicLayout";
import ModernLayout from "./engine/ModernLayout";
import CompactLayout from "./engine/CompactLayout";
import ElegantLayout from "./engine/ElegantLayout";
import BoldLayout from "./engine/BoldLayout";

export interface TemplateMeta {
  id: string;
  name: string;
  category: string;
  description: string;
  accent: string;
  component: ComponentType<TemplateProps>;
}

export const TEMPLATE_CATEGORIES = [
  "All",
  "Software Engineer",
  "DevOps Engineer",
  "UI/UX Designer",
  "Product Manager",
  "Fresher / Student"
] as const;

const ROLE_CATEGORIES = [
  "Software Engineer",
  "DevOps Engineer",
  "UI/UX Designer",
  "Product Manager",
  "Fresher / Student"
];

interface LayoutDef {
  id: string;
  name: string;
  description: string;
  component: ComponentType<TemplateProps>;
}

const LAYOUTS: LayoutDef[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Timeless serif layout with a centered header. Maximum ATS compatibility.",
    component: ClassicLayout
  },
  {
    id: "modern",
    name: "Modern",
    description: "Clean sans-serif design with a colored name and spaced headings.",
    component: ModernLayout
  },
  {
    id: "compact",
    name: "Compact",
    description: "Dense single-page layout that fits more content without hurting parsing.",
    component: CompactLayout
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Refined serif design with letter-spaced headings and hairline accents.",
    component: ElegantLayout
  },
  {
    id: "bold",
    name: "Bold",
    description: "Confident header band with strong section markers. Single column, ATS-safe.",
    component: BoldLayout
  }
];

const ACCENTS = [
  { id: "graphite", name: "Graphite", color: "#374151" },
  { id: "navy", name: "Navy", color: "#1e3a8a" },
  { id: "sky", name: "Sky", color: "#0369a1" },
  { id: "emerald", name: "Emerald", color: "#047857" },
  { id: "teal", name: "Teal", color: "#0f766e" },
  { id: "violet", name: "Violet", color: "#6d28d9" },
  { id: "rose", name: "Rose", color: "#be123c" },
  { id: "amber", name: "Amber", color: "#b45309" },
  { id: "indigo", name: "Indigo", color: "#4338ca" },
  { id: "crimson", name: "Crimson", color: "#991b1b" }
];

/**
 * Parametric template registry: 5 layouts x 10 accent themes = 50 templates.
 * To scale further, add a layout in /templates/engine (one file) or an accent
 * here (one line). Every combination is generated automatically.
 */
export const templates: TemplateMeta[] = LAYOUTS.flatMap((layout, layoutIndex) =>
  ACCENTS.map((accent, accentIndex) => ({
    id: `${layout.id}-${accent.id}`,
    name: `${layout.name} ${accent.name}`,
    category: ROLE_CATEGORIES[(layoutIndex + accentIndex) % ROLE_CATEGORIES.length],
    description: layout.description,
    accent: accent.color,
    component: layout.component
  }))
);

export function getTemplate(id: string): TemplateMeta {
  return templates.find((t) => t.id === id) ?? templates[0];
}
