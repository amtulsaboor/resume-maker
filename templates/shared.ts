import type { Resume, SectionKey } from "@/lib/schema";

export function sectionHasContent(resume: Resume, key: SectionKey): boolean {
  switch (key) {
    case "summary":
      return resume.summary.trim().length > 0;
    case "experience":
      return resume.experience.length > 0;
    case "education":
      return resume.education.length > 0;
    case "skills":
      return resume.skills.some((g) => g.items.some((i) => i.trim()));
    case "projects":
      return resume.projects.length > 0;
    case "certifications":
      return resume.certifications.length > 0;
    case "languages":
      return resume.languages.length > 0;
    case "awards":
      return resume.awards.length > 0;
    case "publications":
      return resume.publications.length > 0;
    case "volunteering":
      return resume.volunteering.length > 0;
    case "courses":
      return resume.courses.length > 0;
    case "interests":
      return resume.interests.some((i) => i.trim());
    case "references":
      return resume.references.length > 0;
    case "custom":
      return resume.custom.some((c) => c.title.trim() || c.content.trim());
  }
}

export function contactLine(resume: Resume): string[] {
  const { email, phone, location, website, linkedin } = resume.personal;
  return [email, phone, location, website, linkedin].filter(Boolean);
}

export function cleanItems(items: string[]): string[] {
  return items.map((i) => i.trim()).filter(Boolean);
}
