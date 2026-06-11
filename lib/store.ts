"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Resume, defaultResume, normalizeResume } from "./schema";

interface ResumeState {
  resume: Resume;
  templateId: string;
  targetRole: string;
  jobDescription: string;
  setResume: (updater: (resume: Resume) => Resume) => void;
  setTemplateId: (id: string) => void;
  setTargetRole: (role: string) => void;
  setJobDescription: (jd: string) => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      resume: defaultResume,
      templateId: "classic-graphite",
      targetRole: "software-engineer",
      jobDescription: "",
      setResume: (updater) => set((s) => ({ resume: updater(s.resume) })),
      setTemplateId: (templateId) => set({ templateId }),
      setTargetRole: (targetRole) => set({ targetRole }),
      setJobDescription: (jobDescription) => set({ jobDescription }),
      reset: () => set({ resume: defaultResume })
    }),
    {
      name: "ats-resume-builder",
      version: 2,
      migrate: (persisted) => {
        const state = (persisted ?? {}) as Partial<ResumeState>;
        return { ...state, resume: normalizeResume(state.resume) } as ResumeState;
      }
    }
  )
);
