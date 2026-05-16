import type { ResumeData } from '../types/resume'

export interface ScoreItem {
  label:   string
  earned:  number
  max:     number
  ok:      boolean
  tip:     string
}

export interface OptimizationResult {
  score:     number   // 0-100
  grade:     'A' | 'B' | 'C' | 'D' | 'F'
  items:     ScoreItem[]
  color:     string
}

export function calculateScore(data: ResumeData): OptimizationResult {
  const p = data.personal
  const items: ScoreItem[] = [
    {
      label:  'Profile photo',
      earned: p.photo ? 5 : 0,
      max:    5,
      ok:     !!p.photo,
      tip:    'Add a professional headshot',
    },
    {
      label:  'Contact details',
      earned: [p.email, p.phone, p.location].filter(Boolean).length * 3,
      max:    9,
      ok:     !!(p.email && p.phone && p.location),
      tip:    'Add email, phone, and location',
    },
    {
      label:  'Online presence',
      earned: [p.linkedin, p.website, p.github].filter(Boolean).length * 3,
      max:    9,
      ok:     !!(p.linkedin || p.website),
      tip:    'Add LinkedIn and/or website',
    },
    {
      label:  'Professional summary',
      earned: data.summary.length > 150 ? 12 : data.summary.length > 80 ? 8 : data.summary.length > 0 ? 4 : 0,
      max:    12,
      ok:     data.summary.length > 150,
      tip:    'Write 2–3 sentences (150+ characters)',
    },
    {
      label:  'Work experience',
      earned: data.experience.length >= 2 ? 14 : data.experience.length === 1 ? 9 : 0,
      max:    14,
      ok:     data.experience.length >= 2,
      tip:    'Include at least 2 positions',
    },
    {
      label:  'Achievement bullets',
      earned: (() => {
        const entries = data.experience.filter(e => e.achievements.filter(a => a.text.trim()).length >= 2)
        return Math.min(entries.length * 5, 15)
      })(),
      max:    15,
      ok:     data.experience.every(e => e.achievements.filter(a => a.text.trim()).length >= 2),
      tip:    'Each role should have 2+ achievement bullets',
    },
    {
      label:  'Education',
      earned: data.education.length > 0 ? 10 : 0,
      max:    10,
      ok:     data.education.length > 0,
      tip:    'Add at least one education entry',
    },
    {
      label:  'Skills section',
      earned: data.skills.length >= 4 ? 10 : data.skills.length >= 2 ? 6 : data.skills.length >= 1 ? 3 : 0,
      max:    10,
      ok:     data.skills.length >= 4,
      tip:    'List 4+ relevant skills',
    },
    {
      label:  'Languages',
      earned: data.languages.length > 0 ? 4 : 0,
      max:    4,
      ok:     data.languages.length > 0,
      tip:    'Add any spoken languages',
    },
    {
      label:  'Projects / Certifications',
      earned: (data.projects.length > 0 || data.certifications.length > 0) ? 6 : 0,
      max:    6,
      ok:     data.projects.length > 0 || data.certifications.length > 0,
      tip:    'Showcase projects or certifications',
    },
  ]

  const total = items.reduce((s, i) => s + i.earned, 0)
  const max   = items.reduce((s, i) => s + i.max,    0)   // 104 — cap to 100
  const score = Math.min(100, Math.round((total / max) * 100))

  const grade =
    score >= 90 ? 'A' :
    score >= 75 ? 'B' :
    score >= 60 ? 'C' :
    score >= 45 ? 'D' : 'F'

  const color =
    score >= 85 ? '#16a34a' :
    score >= 65 ? '#ca8a04' :
    score >= 45 ? '#ea580c' : '#dc2626'

  return { score, grade, items, color }
}
