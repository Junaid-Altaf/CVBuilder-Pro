'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type {
  ResumeData, PersonalInfo, WorkExperience, Education,
  Skill, Language, Certification, Project,
  SectionConfig, ThemeConfig, SectionId, TemplateId,
} from '../types/resume'
import { defaultResumeData } from '../utils/defaults'

// ─── Action Types ─────────────────────────────────────────────────────────────

interface ResumeActions {
  // Personal
  updatePersonal: (u: Partial<PersonalInfo>) => void

  // Summary
  updateSummary: (v: string) => void

  // Experience
  addExperience:      ()                                     => void
  updateExperience:   (id: string, u: Partial<WorkExperience>) => void
  removeExperience:   (id: string)                           => void
  addAchievement:     (expId: string)                        => void
  updateAchievement:  (expId: string, achId: string, t: string) => void
  removeAchievement:  (expId: string, achId: string)         => void

  // Education
  addEducation:    ()                                  => void
  updateEducation: (id: string, u: Partial<Education>) => void
  removeEducation: (id: string)                        => void

  // Skills
  addSkill:    ()                               => void
  updateSkill: (id: string, u: Partial<Skill>) => void
  removeSkill: (id: string)                    => void

  // Languages
  addLanguage:    ()                                  => void
  updateLanguage: (id: string, u: Partial<Language>) => void
  removeLanguage: (id: string)                       => void

  // Certifications
  addCertification:    ()                                       => void
  updateCertification: (id: string, u: Partial<Certification>) => void
  removeCertification: (id: string)                            => void

  // Projects
  addProject:    ()                                => void
  updateProject: (id: string, u: Partial<Project>) => void
  removeProject: (id: string)                      => void

  // Sections
  reorderSections: (ordered: SectionConfig[]) => void
  toggleSection:   (id: SectionId)            => void

  // Theme
  updateTheme: (u: Partial<ThemeConfig>) => void

  // Template
  setTemplate: (id: TemplateId) => void

  // Utilities
  resetToSample: () => void
}

type ResumeStore = { data: ResumeData } & ResumeActions

// ─── Helper: immutable array update ──────────────────────────────────────────

const mapById = <T extends { id: string }>(arr: T[], id: string, u: Partial<T>): T[] =>
  arr.map(item => item.id === id ? { ...item, ...u } : item)

// ─── Store ────────────────────────────────────────────────────────────────────

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      data: defaultResumeData,

      // ── Personal ──────────────────────────────────────────────────────────
      updatePersonal: (u) =>
        set(s => ({ data: { ...s.data, personal: { ...s.data.personal, ...u } } })),

      updateSummary: (v) =>
        set(s => ({ data: { ...s.data, summary: v } })),

      // ── Experience ────────────────────────────────────────────────────────
      addExperience: () =>
        set(s => ({
          data: {
            ...s.data,
            experience: [...s.data.experience, {
              id: nanoid(), company: '', position: '', startDate: '',
              endDate: '', current: false, location: '', achievements: [],
            }],
          },
        })),

      updateExperience: (id, u) =>
        set(s => ({ data: { ...s.data, experience: mapById(s.data.experience, id, u) } })),

      removeExperience: (id) =>
        set(s => ({ data: { ...s.data, experience: s.data.experience.filter(e => e.id !== id) } })),

      addAchievement: (expId) =>
        set(s => ({
          data: {
            ...s.data,
            experience: s.data.experience.map(e =>
              e.id === expId
                ? { ...e, achievements: [...e.achievements, { id: nanoid(), text: '' }] }
                : e),
          },
        })),

      updateAchievement: (expId, achId, text) =>
        set(s => ({
          data: {
            ...s.data,
            experience: s.data.experience.map(e =>
              e.id === expId
                ? { ...e, achievements: e.achievements.map(a => a.id === achId ? { ...a, text } : a) }
                : e),
          },
        })),

      removeAchievement: (expId, achId) =>
        set(s => ({
          data: {
            ...s.data,
            experience: s.data.experience.map(e =>
              e.id === expId
                ? { ...e, achievements: e.achievements.filter(a => a.id !== achId) }
                : e),
          },
        })),

      // ── Education ─────────────────────────────────────────────────────────
      addEducation: () =>
        set(s => ({
          data: {
            ...s.data,
            education: [...s.data.education, {
              id: nanoid(), institution: '', degree: '', field: '',
              startDate: '', endDate: '', gpa: '', description: '',
            }],
          },
        })),

      updateEducation: (id, u) =>
        set(s => ({ data: { ...s.data, education: mapById(s.data.education, id, u) } })),

      removeEducation: (id) =>
        set(s => ({ data: { ...s.data, education: s.data.education.filter(e => e.id !== id) } })),

      // ── Skills ────────────────────────────────────────────────────────────
      addSkill: () =>
        set(s => ({
          data: {
            ...s.data,
            skills: [...s.data.skills, { id: nanoid(), name: '', level: 80, category: 'General' }],
          },
        })),

      updateSkill: (id, u) =>
        set(s => ({ data: { ...s.data, skills: mapById(s.data.skills, id, u) } })),

      removeSkill: (id) =>
        set(s => ({ data: { ...s.data, skills: s.data.skills.filter(sk => sk.id !== id) } })),

      // ── Languages ─────────────────────────────────────────────────────────
      addLanguage: () =>
        set(s => ({
          data: {
            ...s.data,
            languages: [...s.data.languages, { id: nanoid(), name: '', level: 'Intermediate' as const }],
          },
        })),

      updateLanguage: (id, u) =>
        set(s => ({ data: { ...s.data, languages: mapById(s.data.languages, id, u) } })),

      removeLanguage: (id) =>
        set(s => ({ data: { ...s.data, languages: s.data.languages.filter(l => l.id !== id) } })),

      // ── Certifications ────────────────────────────────────────────────────
      addCertification: () =>
        set(s => ({
          data: {
            ...s.data,
            certifications: [...s.data.certifications, {
              id: nanoid(), name: '', issuer: '', date: '', credentialId: '', url: '',
            }],
          },
        })),

      updateCertification: (id, u) =>
        set(s => ({ data: { ...s.data, certifications: mapById(s.data.certifications, id, u) } })),

      removeCertification: (id) =>
        set(s => ({
          data: { ...s.data, certifications: s.data.certifications.filter(c => c.id !== id) },
        })),

      // ── Projects ──────────────────────────────────────────────────────────
      addProject: () =>
        set(s => ({
          data: {
            ...s.data,
            projects: [...s.data.projects, {
              id: nanoid(), name: '', description: '', url: '',
              technologies: '', startDate: '', endDate: '',
            }],
          },
        })),

      updateProject: (id, u) =>
        set(s => ({ data: { ...s.data, projects: mapById(s.data.projects, id, u) } })),

      removeProject: (id) =>
        set(s => ({ data: { ...s.data, projects: s.data.projects.filter(p => p.id !== id) } })),

      // ── Sections ──────────────────────────────────────────────────────────
      reorderSections: (ordered) =>
        set(s => ({ data: { ...s.data, sections: ordered } })),

      toggleSection: (id) =>
        set(s => ({
          data: {
            ...s.data,
            sections: s.data.sections.map(sec =>
              sec.id === id ? { ...sec, enabled: !sec.enabled } : sec),
          },
        })),

      // ── Theme ─────────────────────────────────────────────────────────────
      updateTheme: (u) =>
        set(s => ({ data: { ...s.data, theme: { ...s.data.theme, ...u } } })),

      // ── Template ──────────────────────────────────────────────────────────
      setTemplate: (id) =>
        set(s => ({ data: { ...s.data, template: id } })),

      // ── Reset ─────────────────────────────────────────────────────────────
      resetToSample: () => set({ data: defaultResumeData }),
    }),
    {
      name:    'cv-builder-pro-v1',
      version: 1,
    },
  ),
)
