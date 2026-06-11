"use client";

import { useMemo } from "react";
import { analyzeResume, type Severity } from "@/lib/ats";
import { ROLE_LABELS } from "@/lib/keywords";
import { useResumeStore } from "@/lib/store";
import { TextArea } from "@/components/editor/fields";

const SEVERITY_STYLES: Record<Severity, string> = {
  critical: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  tip: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300"
};

export default function ScorePanel() {
  const resume = useResumeStore((s) => s.resume);
  const targetRole = useResumeStore((s) => s.targetRole);
  const jobDescription = useResumeStore((s) => s.jobDescription);
  const setTargetRole = useResumeStore((s) => s.setTargetRole);
  const setJobDescription = useResumeStore((s) => s.setJobDescription);

  const report = useMemo(
    () => analyzeResume(resume, targetRole, jobDescription),
    [resume, targetRole, jobDescription]
  );

  const barColor =
    report.score >= 75 ? "bg-emerald-500" : report.score >= 50 ? "bg-amber-500" : "bg-red-500";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">ATS Score</h2>
        <span className="text-2xl font-bold">
          {report.score}
          <span className="text-sm font-normal text-slate-400">/100</span>
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${report.score}%` }}
        />
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-600 dark:text-slate-300">
            Target role
          </span>
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {Object.entries(ROLE_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <TextArea
          label="Job description (optional)"
          rows={2}
          placeholder="Paste a job posting to match its keywords"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>
      {report.suggestions.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-sm">
          {report.suggestions.map((s, i) => (
            <li key={i} className="flex items-start gap-2">
              <span
                className={`mt-0.5 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${SEVERITY_STYLES[s.severity]}`}
              >
                {s.severity}
              </span>
              <span>{s.message}</span>
            </li>
          ))}
        </ul>
      )}
      {report.matched.length > 0 && (
        <p className="mt-3 text-xs text-emerald-700 dark:text-emerald-400">
          <strong>Matched keywords:</strong> {report.matched.join(", ")}
        </p>
      )}
      {report.missing.length > 0 && (
        <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
          <strong>Missing keywords:</strong> {report.missing.join(", ")}
        </p>
      )}
    </section>
  );
}
