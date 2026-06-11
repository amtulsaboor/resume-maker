"use client";

import { forwardRef } from "react";
import { useResumeStore } from "@/lib/store";
import { getTemplate } from "@/templates/registry";

const SCALE = 0.75;

const ResumePreview = forwardRef<HTMLDivElement>(function ResumePreview(_props, ref) {
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.templateId);
  const meta = getTemplate(templateId);
  const Template = meta.component;

  return (
    <div className="overflow-auto rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-slate-900">
      <div style={{ width: 794 * SCALE + 8 }}>
        <div style={{ transform: `scale(${SCALE})`, transformOrigin: "top left", width: 794 }}>
          <div ref={ref} className="shadow-lg">
            <Template resume={resume} accent={meta.accent} />
          </div>
        </div>
      </div>
    </div>
  );
});

export default ResumePreview;
