import type { Resume } from "@/lib/schema";

export interface TemplateProps {
  resume: Resume;
  /** Accent color (hex) injected by the template registry. */
  accent: string;
}
