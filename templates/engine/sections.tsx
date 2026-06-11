import type { ComponentType, ReactNode } from "react";
import type { Resume, SectionKey } from "@/lib/schema";
import { SECTION_TITLES } from "@/lib/schema";
import { cleanItems } from "../shared";

export interface SectionStyles {
  Heading: ComponentType<{ children: ReactNode }>;
}

/**
 * Shared ATS-safe section renderers used by every layout.
 * Layouts only provide their Heading style; content structure stays
 * consistent (semantic headings, real lists, no tables, no images).
 */
export function buildSections(resume: Resume, s: SectionStyles): Record<SectionKey, ReactNode> {
  const { Heading } = s;
  return {
    summary: (
      <section>
        <Heading>{SECTION_TITLES.summary}</Heading>
        <p>{resume.summary}</p>
      </section>
    ),
    experience: (
      <section>
        <Heading>{SECTION_TITLES.experience}</Heading>
        {resume.experience.map((e) => (
          <div key={e.id} className="mb-3">
            <div className="flex justify-between gap-4">
              <strong>{e.role}</strong>
              <span className="whitespace-nowrap text-gray-600">
                {e.start} – {e.end}
              </span>
            </div>
            <div className="flex justify-between gap-4 italic text-gray-700">
              <span>{e.company}</span>
              <span>{e.location}</span>
            </div>
            <ul className="ml-5 list-disc">
              {cleanItems(e.bullets).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    ),
    education: (
      <section>
        <Heading>{SECTION_TITLES.education}</Heading>
        {resume.education.map((e) => (
          <div key={e.id} className="mb-2">
            <div className="flex justify-between gap-4">
              <strong>{e.degree}</strong>
              <span className="whitespace-nowrap text-gray-600">
                {e.start} – {e.end}
              </span>
            </div>
            <div className="flex justify-between gap-4 italic text-gray-700">
              <span>{e.school}</span>
              <span>{e.location}</span>
            </div>
            {e.details && <p>{e.details}</p>}
          </div>
        ))}
      </section>
    ),
    skills: (
      <section>
        <Heading>{SECTION_TITLES.skills}</Heading>
        {resume.skills.map((g) => (
          <p key={g.id}>
            <strong>{g.category}: </strong>
            {cleanItems(g.items).join(", ")}
          </p>
        ))}
      </section>
    ),
    projects: (
      <section>
        <Heading>{SECTION_TITLES.projects}</Heading>
        {resume.projects.map((p) => (
          <div key={p.id} className="mb-2">
            <div className="flex justify-between gap-4">
              <strong>{p.name}</strong>
              <span className="italic text-gray-600">{p.link}</span>
            </div>
            <ul className="ml-5 list-disc">
              {cleanItems(p.bullets).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    ),
    certifications: (
      <section>
        <Heading>{SECTION_TITLES.certifications}</Heading>
        {resume.certifications.map((c) => (
          <p key={c.id}>
            <strong>{c.name}</strong> — {c.issuer} ({c.year})
          </p>
        ))}
      </section>
    ),
    languages: (
      <section>
        <Heading>{SECTION_TITLES.languages}</Heading>
        <p>
          {resume.languages
            .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
            .join(" · ")}
        </p>
      </section>
    ),
    awards: (
      <section>
        <Heading>{SECTION_TITLES.awards}</Heading>
        {resume.awards.map((a) => (
          <p key={a.id}>
            <strong>{a.title}</strong> — {a.issuer} ({a.year})
          </p>
        ))}
      </section>
    ),
    publications: (
      <section>
        <Heading>{SECTION_TITLES.publications}</Heading>
        {resume.publications.map((p) => (
          <p key={p.id}>
            <strong>{p.title}</strong> — {p.publisher} ({p.year}){p.link ? ` · ${p.link}` : ""}
          </p>
        ))}
      </section>
    ),
    volunteering: (
      <section>
        <Heading>{SECTION_TITLES.volunteering}</Heading>
        {resume.volunteering.map((v) => (
          <div key={v.id} className="mb-2">
            <div className="flex justify-between gap-4">
              <strong>{v.role}</strong>
              <span className="whitespace-nowrap text-gray-600">
                {v.start} – {v.end}
              </span>
            </div>
            <p className="italic text-gray-700">{v.organization}</p>
            <ul className="ml-5 list-disc">
              {cleanItems(v.bullets).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    ),
    courses: (
      <section>
        <Heading>{SECTION_TITLES.courses}</Heading>
        {resume.courses.map((c) => (
          <p key={c.id}>
            <strong>{c.name}</strong> — {c.institution} ({c.year})
          </p>
        ))}
      </section>
    ),
    interests: (
      <section>
        <Heading>{SECTION_TITLES.interests}</Heading>
        <p>{cleanItems(resume.interests).join(" · ")}</p>
      </section>
    ),
    references: (
      <section>
        <Heading>{SECTION_TITLES.references}</Heading>
        {resume.references.map((r) => (
          <p key={r.id}>
            <strong>{r.name}</strong>
            {r.company ? ` — ${r.company}` : ""}
            {r.contact ? ` · ${r.contact}` : ""}
          </p>
        ))}
      </section>
    ),
    custom: (
      <>
        {resume.custom.map((c) => (
          <section key={c.id}>
            <Heading>{c.title || SECTION_TITLES.custom}</Heading>
            <p className="whitespace-pre-line">{c.content}</p>
          </section>
        ))}
      </>
    )
  };
}
