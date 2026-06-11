import type { ReactNode } from "react";
import type { TemplateProps } from "../types";
import { buildSections } from "./sections";
import { contactLine, sectionHasContent } from "../shared";

export default function ClassicLayout({ resume, accent }: TemplateProps) {
  const Heading = ({ children }: { children: ReactNode }) => (
    <h2
      className="mb-2 mt-5 border-b pb-1 text-[12px] font-bold uppercase tracking-widest"
      style={{ borderColor: accent, color: accent }}
    >
      {children}
    </h2>
  );
  const sections = buildSections(resume, { Heading });
  return (
    <div className="resume-page bg-white p-10 font-serif text-[13px] leading-relaxed text-gray-900">
      <header className="text-center">
        <h1 className="text-[26px] font-bold tracking-wide">{resume.personal.fullName}</h1>
        {resume.personal.title && <p className="text-[14px]">{resume.personal.title}</p>}
        <p className="mt-1 text-[11px]">{contactLine(resume).join("  •  ")}</p>
      </header>
      {resume.sectionOrder
        .filter((key) => sectionHasContent(resume, key))
        .map((key) => (
          <div key={key}>{sections[key]}</div>
        ))}
    </div>
  );
}
