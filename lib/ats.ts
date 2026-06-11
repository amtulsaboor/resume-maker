import type { Resume } from "./schema";
import { ROLE_KEYWORDS } from "./keywords";

export type Severity = "critical" | "warning" | "tip";

export interface Suggestion {
  severity: Severity;
  message: string;
}

export interface AtsReport {
  score: number;
  suggestions: Suggestion[];
  matched: string[];
  missing: string[];
}

const ACTION_VERBS = [
  "led", "built", "created", "designed", "developed", "implemented", "launched",
  "improved", "reduced", "increased", "managed", "delivered", "automated",
  "optimized", "architected", "migrated", "shipped", "drove", "owned",
  "scaled", "mentored", "streamlined"
];

const STOP_WORDS = new Set([
  "the", "and", "with", "for", "you", "will", "are", "our", "that", "this",
  "have", "from", "work", "team", "your", "who", "can", "all", "more", "about",
  "role", "job", "their", "into", "across", "using", "strong", "years", "experience"
]);

function resumeText(resume: Resume): string {
  return JSON.stringify(resume).toLowerCase();
}

function allBullets(resume: Resume): string[] {
  return [
    ...resume.experience.flatMap((e) => e.bullets),
    ...resume.projects.flatMap((p) => p.bullets)
  ]
    .map((b) => b.trim())
    .filter(Boolean);
}

/** Extracts the most frequent meaningful terms from a job description. */
export function extractKeywords(text: string): string[] {
  const counts = new Map<string, number>();
  const tokens = text.toLowerCase().match(/[a-z][a-z+.#/-]{2,}/g) ?? [];
  for (const token of tokens) {
    if (STOP_WORDS.has(token)) continue;
    counts.set(token, (counts.get(token) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word]) => word);
}

/**
 * Scores a resume out of 100 across seven weighted dimensions:
 * contact info (15), summary (10), experience quality (30), education (5),
 * skills (10), content density (10), keyword match (20).
 */
export function analyzeResume(
  resume: Resume,
  role: string,
  jobDescription: string
): AtsReport {
  const suggestions: Suggestion[] = [];
  let score = 0;
  const text = resumeText(resume);

  // Contact info (15)
  if (resume.personal.email) score += 6;
  else suggestions.push({ severity: "critical", message: "Add an email address. ATS systems require contact details." });
  if (resume.personal.phone) score += 4;
  else suggestions.push({ severity: "warning", message: "Add a phone number." });
  if (resume.personal.linkedin) score += 3;
  else suggestions.push({ severity: "tip", message: "Add a LinkedIn URL. Recruiters expect one." });
  if (resume.personal.location) score += 2;
  else suggestions.push({ severity: "tip", message: "Add your location (city, country)." });

  // Summary (10)
  const summaryWords = resume.summary.trim().split(/\s+/).filter(Boolean).length;
  if (summaryWords > 0) score += 5;
  else suggestions.push({ severity: "warning", message: "Add a professional summary (2-3 sentences)." });
  if (summaryWords >= 30 && summaryWords <= 80) score += 5;
  else if (summaryWords > 0)
    suggestions.push({ severity: "tip", message: "Aim for a 30-80 word summary for the best ATS readability." });

  // Experience quality (30)
  const bullets = allBullets(resume);
  if (resume.experience.length > 0) score += 8;
  else suggestions.push({ severity: "critical", message: "Add at least one work experience entry." });
  if (bullets.length > 0 && bullets.length >= resume.experience.length * 2) score += 7;
  else suggestions.push({ severity: "warning", message: "Add 2-4 bullet points per role describing your impact." });
  const verbHits = bullets.filter((b) =>
    ACTION_VERBS.some((v) => b.toLowerCase().startsWith(v))
  ).length;
  if (bullets.length > 0 && verbHits >= bullets.length / 2) score += 8;
  else suggestions.push({ severity: "warning", message: "Start bullet points with strong action verbs (Led, Built, Reduced)." });
  const metricHits = bullets.filter((b) => /\d/.test(b)).length;
  if (bullets.length > 0 && metricHits >= bullets.length / 3) score += 7;
  else suggestions.push({ severity: "tip", message: "Quantify impact with numbers (%, $, time saved) in at least a third of bullets." });

  // Education (5)
  if (resume.education.length > 0) score += 5;
  else suggestions.push({ severity: "warning", message: "Add an education section." });

  // Skills (10)
  const skillItems = resume.skills.flatMap((g) => g.items.map((i) => i.trim()).filter(Boolean));
  if (skillItems.length > 0) score += 4;
  else suggestions.push({ severity: "critical", message: "Add a skills section. ATS keyword matching relies on it." });
  if (skillItems.length >= 8) score += 6;
  else suggestions.push({ severity: "tip", message: "List at least 8 relevant skills." });

  // Content density (10)
  if (text.length > 1500) score += 5;
  else suggestions.push({ severity: "warning", message: "Your resume looks thin. Add more detail to experience and projects." });
  if (text.length < 8000) score += 5;
  else suggestions.push({ severity: "tip", message: "Your resume may exceed two pages. Trim less relevant content." });

  // Keyword match (20)
  const keywords = jobDescription.trim()
    ? extractKeywords(jobDescription)
    : ROLE_KEYWORDS[role] ?? [];
  const matched = keywords.filter((k) => text.includes(k.toLowerCase()));
  const missing = keywords.filter((k) => !text.includes(k.toLowerCase()));
  if (keywords.length > 0) {
    score += Math.round((matched.length / keywords.length) * 20);
    if (missing.length > 0) {
      suggestions.push({
        severity: "warning",
        message: `Add missing keywords where truthful: ${missing.slice(0, 6).join(", ")}.`
      });
    }
  }

  return { score: Math.min(100, Math.round(score)), suggestions, matched, missing };
}
