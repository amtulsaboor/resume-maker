export const ROLE_LABELS: Record<string, string> = {
  "software-engineer": "Software Engineer",
  "devops-engineer": "DevOps Engineer",
  "ui-ux-designer": "UI/UX Designer",
  "product-manager": "Product Manager",
  fresher: "Fresher / Student"
};

export const ROLE_KEYWORDS: Record<string, string[]> = {
  "software-engineer": [
    "javascript", "typescript", "react", "node", "api", "testing", "git",
    "agile", "sql", "aws", "ci/cd", "docker", "performance", "architecture", "microservices"
  ],
  "devops-engineer": [
    "kubernetes", "docker", "terraform", "aws", "ci/cd", "linux", "monitoring",
    "ansible", "automation", "prometheus", "networking", "scripting", "incident", "gitlab"
  ],
  "ui-ux-designer": [
    "figma", "prototyping", "wireframes", "user research", "design system", "usability",
    "accessibility", "interaction design", "visual design", "a/b testing", "personas", "journey"
  ],
  "product-manager": [
    "roadmap", "stakeholders", "metrics", "a/b testing", "user research", "agile",
    "prioritization", "kpi", "go-to-market", "analytics", "strategy", "backlog", "discovery"
  ],
  fresher: [
    "internship", "projects", "teamwork", "communication", "problem solving", "python",
    "java", "sql", "leadership", "coursework", "hackathon", "git"
  ]
};
