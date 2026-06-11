import type { ReactNode } from "react";
import type { TemplateProps } from "../types";
import { buildSections } from "./sections";
import { contactLine, sectionHasContent } from "../shared";

export default function ElegantLayout({ resume, accent }: TemplateProps) {
  const Heading = ({ children }: { children: ReactNode }) => (
    <h2 className="mb-2 mt-6 text-center text-[12px] font-semibold uppercase tracking-[0.3em]" style={{ color: accent }}>
      {children}
    </h2>
  );
  const sections = buildSections(resume, { Heading });
  return (
    <div className="resume-page bg-white p-12 font-serif text-[13px] leading-relaxed text-gray-900">
      <header className="pb-4 text-center">
        <h1 className="text-[24px] font-semibold uppercase tracking-[0.25em]">
          {resume.personal.fullName}
        </h1>
        {resume.personal.title && (
          <p className="mt-1 text-[13px] italic text-gray-600">{resume.personal.title}</p>
        )}
        <p className="mt-2 text-[11px] text-gray-600">{contactLine(resume).join("  ·  ")}</p>
        <div className="mx-auto mt-3 h-px w-32" style={{ backgroundColor: accent }} />
      </header>
      {resume.sectionOrder
        .filter((key) => sectionHasContent(resume, key))
        .map((key) => (
          <div key={key}>{sections[key]}</div>
        ))}
    </div>
  );
}
