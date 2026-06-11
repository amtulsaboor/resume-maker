"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import ScorePanel from "@/components/ats/ScorePanel";
import EditorPanel from "@/components/editor/EditorPanel";
import ResumePreview from "@/components/preview/ResumePreview";
import ThemeToggle from "@/components/ThemeToggle";
import { useResumeStore } from "@/lib/store";
import { templates } from "@/templates/registry";

export default function EditorPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const printRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({ contentRef: printRef, documentTitle: "resume" });
  const templateId = useResumeStore((s) => s.templateId);
  const setTemplateId = useResumeStore((s) => s.setTemplateId);

  if (!mounted) {
    return <p className="p-8 text-sm text-slate-500">Loading editor…</p>;
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <Link href="/" className="font-bold">
          ResumeForge
        </Link>
        <Link
          href="/templates"
          className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          Templates
        </Link>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <select
            value={templateId}
            onChange={(e) => setTemplateId(e.target.value)}
            aria-label="Template"
            className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => handlePrint()}
            className="rounded-md bg-sky-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Download PDF
          </button>
        </div>
      </header>
      <main className="grid gap-4 p-4 lg:grid-cols-2">
        <div className="space-y-4">
          <ScorePanel />
          <EditorPanel />
        </div>
        <div className="lg:sticky lg:top-16 lg:self-start">
          <ResumePreview ref={printRef} />
        </div>
      </main>
    </div>
  );
}
