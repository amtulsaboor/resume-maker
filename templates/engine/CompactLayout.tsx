import type { ReactNode } from "react";
import type { TemplateProps } from "../types";
import { buildSections } from "./sections";
import { contactLine, sectionHasContent } from "../shared";

export default function CompactLayout({ resume, accent }: TemplateProps) {
  const Heading = ({ children }: { children: ReactNode }) => (
    <h2 className="mb-1.5 mt-4 text-[11px] font-bold uppercase tracking-wider" style={{ color: accent }}>
      {children}
    </h2>
  );
  const sections = buildSections(resume, { Heading });
  return (
    <div className="resume-page bg-white p-8 font-sans text-[12px] leading-snug text-gray-900">
      <header className="mb-2 border-b-2 pb-2" style={{ borderColor: accent }}>
        <h1 className="text-[22px] font-bold uppercase tracking-wide">{resume.personal.fullName}</h1>
        <p className="text-[12px]">
          {resume.personal.title}
          {resume.personal.title ? " — " : ""}
          {contactLine(resume).join(" | ")}
        </p>
      </header>
      {resume.sectionOrder
        .filter((key) => sectionHasContent(resume, key))
        .map((key) => (
          <div key={key}>{sections[key]}</div>
        ))}
    </div>
  );
}
