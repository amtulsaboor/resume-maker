"use client";

import type { ReactNode } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useResumeStore } from "@/lib/store";
import {
  SECTION_TITLES,
  newAward,
  newCertification,
  newCourse,
  newCustomSection,
  newEducation,
  newExperience,
  newLanguage,
  newProject,
  newPublication,
  newReference,
  newSkillGroup,
  newVolunteering,
  type SectionKey
} from "@/lib/schema";
import { Field, TextArea } from "./fields";

type ListKey =
  | "experience"
  | "education"
  | "projects"
  | "certifications"
  | "languages"
  | "awards"
  | "publications"
  | "volunteering"
  | "courses"
  | "references"
  | "custom";

interface FieldSpec {
  name: string;
  label: string;
}

interface ListConfig {
  fields: FieldSpec[];
  bullets?: boolean;
  textarea?: FieldSpec;
  factory: () => Record<string, unknown>;
  addLabel: string;
}

const LIST_CONFIG: Record<ListKey, ListConfig> = {
  experience: {
    fields: [
      { name: "role", label: "Role" },
      { name: "company", label: "Company" },
      { name: "location", label: "Location" },
      { name: "start", label: "Start" },
      { name: "end", label: "End" }
    ],
    bullets: true,
    factory: newExperience,
    addLabel: "Add experience"
  },
  education: {
    fields: [
      { name: "degree", label: "Degree" },
      { name: "school", label: "School" },
      { name: "location", label: "Location" },
      { name: "start", label: "Start" },
      { name: "end", label: "End" }
    ],
    textarea: { name: "details", label: "Details" },
    factory: newEducation,
    addLabel: "Add education"
  },
  projects: {
    fields: [
      { name: "name", label: "Project name" },
      { name: "link", label: "Link" }
    ],
    bullets: true,
    factory: newProject,
    addLabel: "Add project"
  },
  certifications: {
    fields: [
      { name: "name", label: "Certification" },
      { name: "issuer", label: "Issuer" },
      { name: "year", label: "Year" }
    ],
    factory: newCertification,
    addLabel: "Add certification"
  },
  languages: {
    fields: [
      { name: "name", label: "Language" },
      { name: "level", label: "Level (e.g. Native, Fluent)" }
    ],
    factory: newLanguage,
    addLabel: "Add language"
  },
  awards: {
    fields: [
      { name: "title", label: "Award" },
      { name: "issuer", label: "Issuer" },
      { name: "year", label: "Year" }
    ],
    factory: newAward,
    addLabel: "Add award"
  },
  publications: {
    fields: [
      { name: "title", label: "Title" },
      { name: "publisher", label: "Publisher" },
      { name: "year", label: "Year" },
      { name: "link", label: "Link" }
    ],
    factory: newPublication,
    addLabel: "Add publication"
  },
  volunteering: {
    fields: [
      { name: "role", label: "Role" },
      { name: "organization", label: "Organization" },
      { name: "start", label: "Start" },
      { name: "end", label: "End" }
    ],
    bullets: true,
    factory: newVolunteering,
    addLabel: "Add volunteering"
  },
  courses: {
    fields: [
      { name: "name", label: "Course" },
      { name: "institution", label: "Institution" },
      { name: "year", label: "Year" }
    ],
    factory: newCourse,
    addLabel: "Add course"
  },
  references: {
    fields: [
      { name: "name", label: "Name" },
      { name: "company", label: "Company" },
      { name: "contact", label: "Contact" }
    ],
    factory: newReference,
    addLabel: "Add reference"
  },
  custom: {
    fields: [{ name: "title", label: "Section title" }],
    textarea: { name: "content", label: "Content" },
    factory: newCustomSection,
    addLabel: "Add custom section"
  }
};

function ListEditor({ section }: { section: ListKey }) {
  const cfg = LIST_CONFIG[section];
  const items = useResumeStore((s) => s.resume[section]) as Array<Record<string, unknown>>;
  const update = useResumeStore((s) => s.setResume);

  const change = (id: string, patch: Record<string, unknown>) =>
    update((r) => ({
      ...r,
      [section]: (r[section] as Array<{ id: string }>).map((it) =>
        it.id === id ? { ...it, ...patch } : it
      )
    }));
  const add = () =>
    update((r) => ({ ...r, [section]: [...(r[section] as unknown[]), cfg.factory()] }));
  const remove = (id: string) =>
    update((r) => ({
      ...r,
      [section]: (r[section] as Array<{ id: string }>).filter((it) => it.id !== id)
    }));

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id as string}
          className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700"
        >
          <div className="grid grid-cols-2 gap-2">
            {cfg.fields.map((f) => (
              <Field
                key={f.name}
                label={f.label}
                value={(item[f.name] as string) ?? ""}
                onChange={(e) => change(item.id as string, { [f.name]: e.target.value })}
              />
            ))}
          </div>
          {cfg.textarea && (
            <TextArea
              label={cfg.textarea.label}
              rows={3}
              value={(item[cfg.textarea.name] as string) ?? ""}
              onChange={(e) => change(item.id as string, { [cfg.textarea!.name]: e.target.value })}
            />
          )}
          {cfg.bullets && (
            <TextArea
              label="Bullet points (one per line)"
              rows={4}
              value={((item.bullets as string[]) ?? []).join("\n")}
              onChange={(e) => change(item.id as string, { bullets: e.target.value.split("\n") })}
            />
          )}
          <button
            type="button"
            onClick={() => remove(item.id as string)}
            className="text-xs font-medium text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="rounded-md border border-dashed border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:border-sky-500 hover:text-sky-600 dark:border-slate-600 dark:text-slate-300"
      >
        + {cfg.addLabel}
      </button>
    </div>
  );
}

function SummaryEditor() {
  const summary = useResumeStore((s) => s.resume.summary);
  const update = useResumeStore((s) => s.setResume);
  return (
    <TextArea
      rows={4}
      value={summary}
      placeholder="2-3 sentences on who you are, your impact, and your focus"
      onChange={(e) => update((r) => ({ ...r, summary: e.target.value }))}
    />
  );
}

function SkillsEditor() {
  const groups = useResumeStore((s) => s.resume.skills);
  const update = useResumeStore((s) => s.setResume);
  const change = (id: string, patch: Partial<{ category: string; items: string[] }>) =>
    update((r) => ({
      ...r,
      skills: r.skills.map((g) => (g.id === id ? { ...g, ...patch } : g))
    }));
  return (
    <div className="space-y-3">
      {groups.map((g) => (
        <div key={g.id} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
          <Field
            label="Category"
            value={g.category}
            onChange={(e) => change(g.id, { category: e.target.value })}
          />
          <TextArea
            label="Skills (comma separated)"
            rows={2}
            value={g.items.join(", ")}
            onChange={(e) => change(g.id, { items: e.target.value.split(",") })}
          />
          <button
            type="button"
            onClick={() => update((r) => ({ ...r, skills: r.skills.filter((x) => x.id !== g.id) }))}
            className="text-xs font-medium text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => update((r) => ({ ...r, skills: [...r.skills, newSkillGroup()] }))}
        className="rounded-md border border-dashed border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:border-sky-500 hover:text-sky-600 dark:border-slate-600 dark:text-slate-300"
      >
        + Add skill group
      </button>
    </div>
  );
}

function InterestsEditor() {
  const interests = useResumeStore((s) => s.resume.interests);
  const update = useResumeStore((s) => s.setResume);
  return (
    <TextArea
      label="Interests (comma separated)"
      rows={2}
      value={interests.join(", ")}
      onChange={(e) => update((r) => ({ ...r, interests: e.target.value.split(",") }))}
    />
  );
}

function PersonalForm() {
  const personal = useResumeStore((s) => s.resume.personal);
  const update = useResumeStore((s) => s.setResume);
  const change = (key: keyof typeof personal, value: string) =>
    update((r) => ({ ...r, personal: { ...r.personal, [key]: value } }));
  const fields: Array<{ key: keyof typeof personal; label: string }> = [
    { key: "fullName", label: "Full name" },
    { key: "title", label: "Job title" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "location", label: "Location" },
    { key: "website", label: "Website" },
    { key: "linkedin", label: "LinkedIn" }
  ];
  return (
    <div className="grid grid-cols-2 gap-2">
      {fields.map((f) => (
        <Field
          key={f.key}
          label={f.label}
          value={personal[f.key]}
          onChange={(e) => change(f.key, e.target.value)}
        />
      ))}
    </div>
  );
}

function SortableSection({
  id,
  title,
  children
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <section
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
    >
      <details>
        <summary className="flex cursor-pointer items-center justify-between gap-2 px-4 py-3">
          <span className="font-semibold">{title}</span>
          <button
            type="button"
            {...attributes}
            {...listeners}
            onClick={(e) => e.preventDefault()}
            aria-label={`Reorder ${title}`}
            className="cursor-grab rounded px-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            ⠿
          </button>
        </summary>
        <div className="border-t border-slate-200 p-4 dark:border-slate-700">{children}</div>
      </details>
    </section>
  );
}

function renderEditor(key: SectionKey): ReactNode {
  if (key === "summary") return <SummaryEditor />;
  if (key === "skills") return <SkillsEditor />;
  if (key === "interests") return <InterestsEditor />;
  return <ListEditor section={key as ListKey} />;
}

export default function EditorPanel() {
  const order = useResumeStore((s) => s.resume.sectionOrder);
  const update = useResumeStore((s) => s.setResume);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  );

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    update((r) => {
      const oldIndex = r.sectionOrder.indexOf(active.id as SectionKey);
      const newIndex = r.sectionOrder.indexOf(over.id as SectionKey);
      return { ...r, sectionOrder: arrayMove(r.sectionOrder, oldIndex, newIndex) };
    });
  };

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="mb-3 font-semibold">Personal Info</h2>
        <PersonalForm />
      </section>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          {order.map((key) => (
            <SortableSection key={key} id={key} title={SECTION_TITLES[key]}>
              {renderEditor(key)}
            </SortableSection>
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}
