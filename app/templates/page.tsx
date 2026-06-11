"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { defaultResume } from "@/lib/schema";
import { useResumeStore } from "@/lib/store";
import { TEMPLATE_CATEGORIES, templates } from "@/templates/registry";

export default function TemplatesPage() {
  const [category, setCategory] = useState<string>("All");
  const router = useRouter();
  const setTemplateId = useResumeStore((s) => s.setTemplateId);

  const visible = templates.filter((t) => category === "All" || t.category === category);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <Link href="/" className="font-bold">
          ResumeForge
        </Link>
        <Link
          href="/editor"
          className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          Editor
        </Link>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </header>
      <main className="p-6">
        <h1 className="text-2xl font-bold">{templates.length} ATS-friendly templates</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Every template is single-column, semantically structured, and safe for resume parsers.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TEMPLATE_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3 py-1 text-sm ${
                category === c
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-300 text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((t) => {
            const Preview = t.component;
            return (
              <div
                key={t.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="h-[300px] overflow-hidden bg-slate-100">
                  <div
                    className="pointer-events-none origin-top-left scale-[0.33]"
                    style={{ width: 794 }}
                  >
                    <Preview resume={defaultResume} accent={t.accent} />
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold">{t.name}</h2>
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: t.accent }}
                    />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.category}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setTemplateId(t.id);
                      router.push("/editor");
                    }}
                    className="mt-2 w-full rounded-md bg-sky-600 py-1.5 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Use this template
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
