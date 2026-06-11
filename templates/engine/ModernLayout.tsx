import type { ReactNode } from "react";
import type { TemplateProps } from "../types";
import { buildSections } from "./sections";
import { contactLine, sectionHasContent } from "../shared";

export default function ModernLayout({ resume, accent }: TemplateProps) {
  const Heading = ({ children }: { children: ReactNode }) => (
    <h2
      className="mb-2 mt-6 text-[12px] font-bold uppercase tracking-[0.2em]"
      style={{ color: accent }}
    >
      {children}
    </h2>
  );
  const sections = buildSections(resume, { Heading });
  return (
    <div className="resume-page bg-white p-10 font-sans text-[13px] leading-relaxed text-gray-900">
      <header>
        <h1 className="text-[28px] font-bold" style={{ color: accent }}>
          {resume.personal.fullName}
        </h1>
        {resume.personal.title && (
          <p className="text-[14px] font-medium text-gray-600">{resume.personal.title}</p>
        )}
        <p className="mt-1 text-[11px] text-gray-500">{contactLine(resume).join(" · ")}</p>
      </header>
      {resume.sectionOrder
        .filter((key) => sectionHasContent(resume, key))
        .map((key) => (
          <div key={key}>{sections[key]}</div>
        ))}
    </div>
  );
}
