# ResumeForge – ATS Resume Builder

A production-grade ATS resume builder SaaS: 50 ATS-friendly templates, a real-time ATS score
with keyword matching, drag-and-drop section reordering, auto-save, dark mode, and
pixel-perfect PDF export.

## Features

- **Live editor** with split-screen preview that updates as you type
- **14 resume sections**: personal info, summary, experience, education, skills, projects,
  certifications, languages, awards, publications, volunteering, courses, interests,
  references, and custom sections
- **50 templates** generated from a parametric engine (5 layouts x 10 accent themes),
  categorized by role (Software Engineer, DevOps, UI/UX, Product Manager, Fresher)
- **ATS optimization engine**: 0-100 score, actionable suggestions, action-verb and metric
  detection, and keyword matching against a target role or a pasted job description
- **Pixel-perfect PDF export** (A4) via the browser print pipeline
- **Auto-save** to localStorage, **dark mode**, fully responsive

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Zustand (state + localStorage persistence)
- Zod (resume data schema)
- dnd-kit (section reordering), react-to-print (PDF export)

## Project structure

```
app/                 Routes: landing, /editor, /templates
components/
  ats/               ATS score panel
  editor/            Form fields and section editors
  preview/           Live resume preview
lib/
  schema.ts          Resume data model (zod) + defaults + migration
  store.ts           Zustand store with persistence
  ats.ts             ATS scoring engine (pure functions)
  keywords.ts        Role keyword data
templates/
  engine/            5 base layouts + shared section renderers
  registry.ts        Parametric registry (layouts x accents = 50 templates)
  types.ts           Template contract
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding templates

1. **New color variant**: add one line to `ACCENTS` in `templates/registry.ts`
   (+5 templates instantly).
2. **New layout**: create one file in `templates/engine/` implementing `TemplateProps`
   (header + heading style; section content is shared), then add it to `LAYOUTS`
   (+10 templates instantly).

ATS rules for all templates: single column, semantic headings, real lists, no tables for
layout, no images in parsed content.

## Deployment

**GitLab Pages** (configured in `.gitlab-ci.yml`): merging to the default branch builds a
static export and publishes it automatically.

**Vercel**: import the repo, framework preset Next.js, no environment variables required.
Remove `output: "export"` from `next.config.mjs` if you later add server features.

## License

Proprietary. All rights reserved.
