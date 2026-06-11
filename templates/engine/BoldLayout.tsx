import type { ReactNode } from "react";
import type { TemplateProps } from "../types";
import { buildSections } from "./sections";
import { contactLine, sectionHasContent } from "../shared";

export default function BoldLayout({ resume, accent }: TemplateProps) {
  const Heading = ({ children }: { children: ReactNode }) => (
    <h2
      className="mb-2 mt-5 border-l-4 pl-2 text-[13px] font-extrabold uppercase tracking-wide"
      style={{ borderColor: accent }}
    >
      {children}
    </h2>
  );
  const sections = buildSections(resume, { Heading });
  return (
    <div className="resume-page bg-white font-sans text-[13px] leading-relaxed text-gray-900">
      <header className="px-10 py-6 text-white" style={{ backgroundColor: accent }}>
        <h1 className="text-[28px] font-extrabold">{resume.personal.fullName}</h1>
        {resume.personal.title && <p className="text-[14px] opacity-90">{resume.personal.title}</p>}
        <p className="mt-1 text-[11px] opacity-80">{contactLine(resume).join(" · ")}</p>
      </header>
      <div className="px-10 pb-10 pt-2">
        {resume.sectionOrder
          .filter((key) => sectionHasContent(resume, key))
          .map((key) => (
            <div key={key}>{sections[key]}</div>
          ))}
      </div>
    </div>
  );
}
