import { z } from "zod";

export const SECTION_KEYS = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages",
  "awards",
  "publications",
  "volunteering",
  "courses",
  "interests",
  "references",
  "custom"
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const SECTION_TITLES: Record<SectionKey, string> = {
  summary: "Professional Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  languages: "Languages",
  awards: "Awards",
  publications: "Publications",
  volunteering: "Volunteering",
  courses: "Courses",
  interests: "Interests",
  references: "References",
  custom: "Additional Information"
};

export const newId = (): string => Math.random().toString(36).slice(2, 10);

export const experienceItemSchema = z.object({
  id: z.string(),
  role: z.string(),
  company: z.string(),
  location: z.string(),
  start: z.string(),
  end: z.string(),
  bullets: z.array(z.string())
});

export const educationItemSchema = z.object({
  id: z.string(),
  degree: z.string(),
  school: z.string(),
  location: z.string(),
  start: z.string(),
  end: z.string(),
  details: z.string()
});

export const skillGroupSchema = z.object({
  id: z.string(),
  category: z.string(),
  items: z.array(z.string())
});

export const projectItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  link: z.string(),
  bullets: z.array(z.string())
});

export const certificationItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  issuer: z.string(),
  year: z.string()
});

export const languageItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  level: z.string()
});

export const awardItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  issuer: z.string(),
  year: z.string()
});

export const publicationItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  publisher: z.string(),
  year: z.string(),
  link: z.string()
});

export const volunteeringItemSchema = z.object({
  id: z.string(),
  role: z.string(),
  organization: z.string(),
  start: z.string(),
  end: z.string(),
  bullets: z.array(z.string())
});

export const courseItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  institution: z.string(),
  year: z.string()
});

export const referenceItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  company: z.string(),
  contact: z.string()
});

export const customSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string()
});

export const resumeSchema = z.object({
  personal: z.object({
    fullName: z.string(),
    title: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    website: z.string(),
    linkedin: z.string()
  }),
  summary: z.string(),
  experience: z.array(experienceItemSchema),
  education: z.array(educationItemSchema),
  skills: z.array(skillGroupSchema),
  projects: z.array(projectItemSchema),
  certifications: z.array(certificationItemSchema),
  languages: z.array(languageItemSchema),
  awards: z.array(awardItemSchema),
  publications: z.array(publicationItemSchema),
  volunteering: z.array(volunteeringItemSchema),
  courses: z.array(courseItemSchema),
  interests: z.array(z.string()),
  references: z.array(referenceItemSchema),
  custom: z.array(customSectionSchema),
  sectionOrder: z.array(z.enum(SECTION_KEYS))
});

export type Resume = z.infer<typeof resumeSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type ProjectItem = z.infer<typeof projectItemSchema>;
export type CertificationItem = z.infer<typeof certificationItemSchema>;
export type LanguageItem = z.infer<typeof languageItemSchema>;
export type AwardItem = z.infer<typeof awardItemSchema>;
export type PublicationItem = z.infer<typeof publicationItemSchema>;
export type VolunteeringItem = z.infer<typeof volunteeringItemSchema>;
export type CourseItem = z.infer<typeof courseItemSchema>;
export type ReferenceItem = z.infer<typeof referenceItemSchema>;
export type CustomSection = z.infer<typeof customSectionSchema>;

export const newExperience = (): ExperienceItem => ({ id: newId(), role: "", company: "", location: "", start: "", end: "", bullets: [] });
export const newEducation = (): EducationItem => ({ id: newId(), degree: "", school: "", location: "", start: "", end: "", details: "" });
export const newSkillGroup = (): SkillGroup => ({ id: newId(), category: "", items: [] });
export const newProject = (): ProjectItem => ({ id: newId(), name: "", link: "", bullets: [] });
export const newCertification = (): CertificationItem => ({ id: newId(), name: "", issuer: "", year: "" });
export const newLanguage = (): LanguageItem => ({ id: newId(), name: "", level: "" });
export const newAward = (): AwardItem => ({ id: newId(), title: "", issuer: "", year: "" });
export const newPublication = (): PublicationItem => ({ id: newId(), title: "", publisher: "", year: "", link: "" });
export const newVolunteering = (): VolunteeringItem => ({ id: newId(), role: "", organization: "", start: "", end: "", bullets: [] });
export const newCourse = (): CourseItem => ({ id: newId(), name: "", institution: "", year: "" });
export const newReference = (): ReferenceItem => ({ id: newId(), name: "", company: "", contact: "" });
export const newCustomSection = (): CustomSection => ({ id: newId(), title: "", content: "" });

export const defaultResume: Resume = {
  personal: {
    fullName: "Alex Morgan",
    title: "Senior Software Engineer",
    email: "alex.morgan@email.com",
    phone: "+1 555 010 2233",
    location: "Austin, TX",
    website: "alexmorgan.dev",
    linkedin: "linkedin.com/in/alexmorgan"
  },
  summary:
    "Senior software engineer with 7+ years of experience building scalable web platforms. Led teams of up to 6 engineers, shipped products used by 2M+ monthly users, and reduced infrastructure costs by 35%. Strong focus on performance, developer experience, and clean architecture.",
  experience: [
    {
      id: "exp1",
      role: "Senior Software Engineer",
      company: "Northwind Labs",
      location: "Austin, TX",
      start: "2021",
      end: "Present",
      bullets: [
        "Led migration of a monolith to microservices, reducing deploy time by 80%",
        "Built a real-time analytics pipeline processing 50M events per day",
        "Mentored 4 junior engineers; 2 promoted within 12 months"
      ]
    },
    {
      id: "exp2",
      role: "Software Engineer",
      company: "Brightline Systems",
      location: "Remote",
      start: "2018",
      end: "2021",
      bullets: [
        "Developed customer-facing dashboard in React used by 40K businesses",
        "Improved API p95 latency from 900ms to 180ms through query optimization",
        "Automated CI/CD pipelines, cutting release cycles from weekly to daily"
      ]
    }
  ],
  education: [
    {
      id: "edu1",
      degree: "B.S. Computer Science",
      school: "University of Texas at Austin",
      location: "Austin, TX",
      start: "2014",
      end: "2018",
      details: "GPA 3.8/4.0. Dean's List."
    }
  ],
  skills: [
    { id: "sk1", category: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Go"] },
    { id: "sk2", category: "Technologies", items: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Docker", "Kubernetes"] }
  ],
  projects: [
    {
      id: "pr1",
      name: "OpenMetrics",
      link: "github.com/alexmorgan/openmetrics",
      bullets: [
        "Open-source observability toolkit with 1.2K GitHub stars",
        "Designed plugin architecture adopted by 30+ community contributors"
      ]
    }
  ],
  certifications: [
    { id: "ce1", name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2023" }
  ],
  languages: [
    { id: "la1", name: "English", level: "Native" },
    { id: "la2", name: "Spanish", level: "Professional" }
  ],
  awards: [{ id: "aw1", title: "Engineering Excellence Award", issuer: "Northwind Labs", year: "2023" }],
  publications: [],
  volunteering: [],
  courses: [],
  interests: ["Open source", "Trail running", "Photography"],
  references: [],
  custom: [],
  sectionOrder: [
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
    "languages",
    "awards",
    "publications",
    "volunteering",
    "courses",
    "interests",
    "references",
    "custom"
  ]
};

/**
 * Fills missing fields and section keys so resumes saved with older
 * versions of the data model keep working after upgrades.
 */
export function normalizeResume(raw: unknown): Resume {
  if (!raw || typeof raw !== "object") return defaultResume;
  const r = raw as Partial<Resume>;
  const arr = <T,>(v: T[] | undefined): T[] => (Array.isArray(v) ? v : []);
  const order = (Array.isArray(r.sectionOrder) ? r.sectionOrder : []).filter(
    (k): k is SectionKey => (SECTION_KEYS as readonly string[]).includes(k as string)
  );
  for (const key of SECTION_KEYS) {
    if (!order.includes(key)) order.push(key);
  }
  return {
    personal: { ...defaultResume.personal, ...(r.personal ?? {}) },
    summary: typeof r.summary === "string" ? r.summary : "",
    experience: arr(r.experience),
    education: arr(r.education),
    skills: arr(r.skills),
    projects: arr(r.projects),
    certifications: arr(r.certifications),
    languages: arr(r.languages),
    awards: arr(r.awards),
    publications: arr(r.publications),
    volunteering: arr(r.volunteering),
    courses: arr(r.courses),
    interests: arr(r.interests),
    references: arr(r.references),
    custom: arr(r.custom),
    sectionOrder: order
  };
}
