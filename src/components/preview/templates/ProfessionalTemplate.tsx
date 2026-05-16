'use client'

import type { ResumeData } from '@/types/resume'
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react'

function fmt(d: string) {
  if (!d) return ''
  const [y, m] = d.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[Number(m) - 1] ?? ''} ${y}`
}

// ── Professional Template: single column, classic style ───────────────────────
export function ProfessionalTemplate({ data }: { data: ResumeData }) {
  const p = data.personal
  const sections = [...data.sections].sort((a, b) => a.order - b.order)

  return (
    <div className="cv-paper p-10" style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>
      {/* Header */}
      <header className="text-center pb-5" style={{ borderBottom: '3px solid var(--cv-primary)' }}>
        {p.photo && (
          <div className="flex justify-center mb-3">
            <img src={p.photo} alt={`${p.firstName} ${p.lastName}`} className="w-20 h-20 rounded-full object-cover border-2" style={{ borderColor: 'var(--cv-primary)' }} />
          </div>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {p.firstName} {p.lastName}
        </h1>
        {p.title && (
          <p className="text-sm font-semibold mt-1" style={{ color: 'var(--cv-primary)' }}>{p.title}</p>
        )}
        {/* Contact row */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 mt-3">
          {p.email    && <span className="flex items-center gap-1 text-[11px] text-slate-600"><Mail    size={10} />{p.email}</span>}
          {p.phone    && <span className="flex items-center gap-1 text-[11px] text-slate-600"><Phone   size={10} />{p.phone}</span>}
          {p.location && <span className="flex items-center gap-1 text-[11px] text-slate-600"><MapPin  size={10} />{p.location}</span>}
          {p.website  && <span className="flex items-center gap-1 text-[11px] text-slate-600"><Globe   size={10} />{p.website}</span>}
          {p.linkedin && <span className="flex items-center gap-1 text-[11px] text-slate-600"><Linkedin size={10} />{p.linkedin}</span>}
          {p.github   && <span className="flex items-center gap-1 text-[11px] text-slate-600"><Github  size={10} />{p.github}</span>}
        </div>
      </header>

      <div className="mt-5 space-y-5">
        {sections.map(sec => {
          if (!sec.enabled) return null

          if (sec.id === 'summary' && data.summary) return (
            <section key="summary" className="cv-section">
              <ProfHeading label="Professional Summary" />
              <p className="text-xs text-slate-600 leading-relaxed">{data.summary}</p>
            </section>
          )

          if (sec.id === 'experience' && data.experience.length > 0) return (
            <section key="experience" className="cv-section">
              <ProfHeading label="Work Experience" />
              <div className="space-y-4">
                {data.experience.map(exp => (
                  <div key={exp.id} className="cv-exp-item">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800">{exp.position}</h3>
                        <p className="text-xs font-medium" style={{ color: 'var(--cv-primary)' }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                      </div>
                      <p className="text-[10px] text-slate-500 flex-shrink-0 ml-4">{fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}</p>
                    </div>
                    {exp.achievements.length > 0 && (
                      <ul className="mt-1.5 space-y-0.5">
                        {exp.achievements.filter(a => a.text.trim()).map(ach => (
                          <li key={ach.id} className="cv-bullet text-xs text-slate-600 pl-4">{ach.text}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'education' && data.education.length > 0) return (
            <section key="education" className="cv-section">
              <ProfHeading label="Education" />
              <div className="space-y-3">
                {data.education.map(edu => (
                  <div key={edu.id} className="cv-exp-item flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                      <p className="text-xs font-medium" style={{ color: 'var(--cv-primary)' }}>{edu.institution}</p>
                      {edu.gpa && <p className="text-[10px] text-slate-500">GPA: {edu.gpa}</p>}
                      {edu.description && <p className="text-[10px] text-slate-500">{edu.description}</p>}
                    </div>
                    <p className="text-[10px] text-slate-500 flex-shrink-0 ml-4">{fmt(edu.startDate)} – {fmt(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'skills' && data.skills.length > 0) return (
            <section key="skills" className="cv-section">
              <ProfHeading label="Skills" />
              <div className="space-y-1.5">
                {data.skills.map(sk => (
                  <div key={sk.id} className="flex items-center gap-3">
                    <span className="text-xs text-slate-700 w-28 flex-shrink-0">{sk.name}</span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${sk.level}%`, background: 'var(--cv-primary)' }} />
                    </div>
                    <span className="text-[10px] text-slate-400 w-8 text-right">{sk.level}%</span>
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'languages' && data.languages.length > 0) return (
            <section key="languages" className="cv-section">
              <ProfHeading label="Languages" />
              <div className="flex flex-wrap gap-2">
                {data.languages.map(lang => (
                  <span
                    key={lang.id}
                    className="text-xs px-2.5 py-1 rounded-full border font-medium text-slate-700"
                    style={{ borderColor: 'var(--cv-primary)' }}
                  >
                    {lang.name} · <span className="font-normal text-slate-500">{lang.level}</span>
                  </span>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'projects' && data.projects.length > 0) return (
            <section key="projects" className="cv-section">
              <ProfHeading label="Projects" />
              <div className="space-y-3">
                {data.projects.map(proj => (
                  <div key={proj.id} className="cv-exp-item">
                    <div className="flex justify-between">
                      <h3 className="text-sm font-bold text-slate-800">{proj.name}</h3>
                      {proj.url && <span className="text-[10px]" style={{ color: 'var(--cv-primary)' }}>{proj.url}</span>}
                    </div>
                    {proj.description && <p className="text-xs text-slate-600 mt-0.5">{proj.description}</p>}
                    {proj.technologies && (
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        <span className="font-semibold">Tech: </span>{proj.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'certifications' && data.certifications.length > 0) return (
            <section key="certifications" className="cv-section">
              <ProfHeading label="Certifications" />
              <div className="space-y-2">
                {data.certifications.map(cert => (
                  <div key={cert.id} className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{cert.name}</p>
                      <p className="text-[10px] text-slate-500">{cert.issuer}</p>
                    </div>
                    <p className="text-[10px] text-slate-500 flex-shrink-0 ml-4">{fmt(cert.date)}</p>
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

function ProfHeading({ label }: { label: string }) {
  return (
    <div className="mb-3">
      <h2 className="text-[10px] font-extrabold uppercase tracking-[0.22em] pb-1.5 border-b-2" style={{ color: 'var(--cv-primary)', borderColor: 'var(--cv-primary)' }}>
        {label}
      </h2>
    </div>
  )
}
