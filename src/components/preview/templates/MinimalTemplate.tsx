'use client'

import type { ResumeData } from '@/types/resume'
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react'

function fmt(d: string) {
  if (!d) return ''
  const [y, m] = d.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[Number(m) - 1] ?? ''} ${y}`
}

// ── Minimal Template: ultra-clean typography-first layout ─────────────────────
export function MinimalTemplate({ data }: { data: ResumeData }) {
  const p = data.personal
  const sections = [...data.sections].sort((a, b) => a.order - b.order)

  return (
    <div className="cv-paper p-12" style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>
      {/* Header */}
      <header className="mb-7">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[26px] font-light tracking-tight text-slate-900">
              {p.firstName} <span className="font-semibold">{p.lastName}</span>
            </h1>
            {p.title && (
              <p className="text-sm mt-1" style={{ color: 'var(--cv-accent)' }}>{p.title}</p>
            )}
          </div>
          {p.photo && (
            <img src={p.photo} alt="" className="w-16 h-16 rounded object-cover" />
          )}
        </div>

        {/* Thin accent underline */}
        <div className="mt-3 h-[2px] w-16 rounded-full" style={{ background: 'var(--cv-accent)' }} />

        {/* Contact inline */}
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3">
          {p.email    && <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><Mail    size={10} className="text-slate-400" />{p.email}</span>}
          {p.phone    && <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><Phone   size={10} className="text-slate-400" />{p.phone}</span>}
          {p.location && <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><MapPin  size={10} className="text-slate-400" />{p.location}</span>}
          {p.website  && <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><Globe   size={10} className="text-slate-400" />{p.website}</span>}
          {p.linkedin && <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><Linkedin size={10} className="text-slate-400" />{p.linkedin}</span>}
          {p.github   && <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><Github  size={10} className="text-slate-400" />{p.github}</span>}
        </div>
      </header>

      <div className="space-y-6">
        {sections.map(sec => {
          if (!sec.enabled) return null

          if (sec.id === 'summary' && data.summary) return (
            <section key="summary" className="cv-section">
              <MinHeading label="Summary" />
              <p className="text-xs text-slate-600 leading-relaxed">{data.summary}</p>
            </section>
          )

          if (sec.id === 'experience' && data.experience.length > 0) return (
            <section key="experience" className="cv-section">
              <MinHeading label="Experience" />
              <div className="space-y-4">
                {data.experience.map(exp => (
                  <div key={exp.id} className="cv-exp-item grid grid-cols-[1fr_auto] gap-x-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">{exp.position}</h3>
                      <p className="text-xs text-slate-500">{exp.company}{exp.location ? `, ${exp.location}` : ''}</p>
                      {exp.achievements.length > 0 && (
                        <ul className="mt-1.5 space-y-0.5">
                          {exp.achievements.filter(a => a.text.trim()).map(ach => (
                            <li key={ach.id} className="cv-bullet text-xs text-slate-600 pl-4">{ach.text}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 text-right whitespace-nowrap">{fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}</p>
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'education' && data.education.length > 0) return (
            <section key="education" className="cv-section">
              <MinHeading label="Education" />
              <div className="space-y-3">
                {data.education.map(edu => (
                  <div key={edu.id} className="cv-exp-item grid grid-cols-[1fr_auto] gap-x-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">{edu.degree}{edu.field ? `, ${edu.field}` : ''}</h3>
                      <p className="text-xs text-slate-500">{edu.institution}{edu.gpa ? ` — GPA ${edu.gpa}` : ''}</p>
                    </div>
                    <p className="text-[10px] text-slate-400 text-right whitespace-nowrap">{fmt(edu.startDate)} – {fmt(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'skills' && data.skills.length > 0) return (
            <section key="skills" className="cv-section">
              <MinHeading label="Skills" />
              <div className="flex flex-wrap gap-2">
                {data.skills.map(sk => (
                  <span
                    key={sk.id}
                    className="text-xs px-3 py-1 rounded-full text-slate-700"
                    style={{ background: 'color-mix(in srgb, var(--cv-primary) 10%, white)' }}
                  >
                    {sk.name}
                  </span>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'languages' && data.languages.length > 0) return (
            <section key="languages" className="cv-section">
              <MinHeading label="Languages" />
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {data.languages.map(lang => (
                  <span key={lang.id} className="text-xs text-slate-600">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-slate-400"> · {lang.level}</span>
                  </span>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'projects' && data.projects.length > 0) return (
            <section key="projects" className="cv-section">
              <MinHeading label="Projects" />
              <div className="space-y-3">
                {data.projects.map(proj => (
                  <div key={proj.id} className="cv-exp-item">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-sm font-semibold text-slate-800">{proj.name}</h3>
                      {proj.url && <span className="text-[10px] text-slate-400 ml-4">{proj.url}</span>}
                    </div>
                    {proj.description && <p className="text-xs text-slate-600 mt-0.5">{proj.description}</p>}
                    {proj.technologies && (
                      <p className="text-[10px] text-slate-400 mt-0.5">{proj.technologies}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'certifications' && data.certifications.length > 0) return (
            <section key="certifications" className="cv-section">
              <MinHeading label="Certifications" />
              <div className="space-y-1.5">
                {data.certifications.map(cert => (
                  <div key={cert.id} className="flex justify-between items-baseline">
                    <div>
                      <span className="text-xs font-medium text-slate-700">{cert.name}</span>
                      {cert.issuer && <span className="text-xs text-slate-400"> · {cert.issuer}</span>}
                    </div>
                    <p className="text-[10px] text-slate-400 ml-4">{fmt(cert.date)}</p>
                  </div>
                ))}
              </div>
            </section>
          )

          return null
        })}
      </div>
    </div>
  )
}

function MinHeading({ label }: { label: string }) {
  return (
    <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-2.5">
      {label}
    </h2>
  )
}
