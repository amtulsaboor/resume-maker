import Link from "next/link";

const FEATURES = [
  {
    title: "50 ATS-friendly templates",
    body: "Five distinct layouts in ten accent themes. Single-column, semantic structure, no tables or images that break resume parsers."
  },
  {
    title: "Real-time ATS score",
    body: "A live 0-100 score with concrete suggestions: missing sections, weak bullet points, and keyword gaps against your target job."
  },
  {
    title: "Pixel-perfect PDF export",
    body: "Download exactly what you see in the preview. A4 sizing, consistent typography, zero formatting loss."
  },
  {
    title: "Every section you need",
    body: "Experience, education, skills, projects, certifications, languages, awards, publications, volunteering, courses, interests, references, and custom sections."
  },
  {
    title: "Drag-and-drop ordering",
    body: "Reorder any section to match the story you want to tell. The preview and PDF update instantly."
  },
  {
    title: "Auto-save, no signup",
    body: "Your resume is saved in your browser as you type. Open the editor and pick up right where you left off."
  }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-4">
        <span className="text-lg font-bold">ResumeForge</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/templates" className="text-slate-500 hover:text-slate-900 dark:hover:text-white">
            Templates
          </Link>
          <Link
            href="/editor"
            className="rounded-md bg-sky-600 px-4 py-1.5 font-semibold text-white hover:bg-sky-700"
          >
            Open editor
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-6">
        <section className="py-20 text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Build a resume that gets past the robots and impresses the humans
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            50 ATS-friendly templates, a real-time ATS score with keyword matching, and instant
            pixel-perfect PDF export. Free, fast, and no signup required.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/editor"
              className="rounded-md bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700"
            >
              Build my resume
            </Link>
            <Link
              href="/templates"
              className="rounded-md border border-slate-300 px-6 py-3 font-semibold hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500"
            >
              Browse templates
            </Link>
          </div>
        </section>
        <section className="grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-200 p-5 dark:border-slate-800"
            >
              <h2 className="font-semibold">{f.title}</h2>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{f.body}</p>
            </div>
          ))}
        </section>
      </main>
      <footer className="border-t border-slate-200 px-6 py-6 text-center text-sm text-slate-400 dark:border-slate-800">
        ResumeForge — ATS Resume Builder
      </footer>
    </div>
  );
}
