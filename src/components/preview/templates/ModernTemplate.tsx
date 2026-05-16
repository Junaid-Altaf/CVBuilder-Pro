'use client'

import type { ResumeData } from '@/types/resume'
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react'

// ── Helper: format YYYY-MM dates ─────────────────────────────────────────────
function fmt(d: string) {
  if (!d) return ''
  const [y, m] = d.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[Number(m) - 1] ?? ''} ${y}`
}

const LANG_DOTS: Record<string, number> = {
  Native: 5, Fluent: 5, Advanced: 4, Intermediate: 3, Basic: 2, Beginner: 1,
}

// ── Modern Template: two-column sidebar layout ────────────────────────────────
export function ModernTemplate({ data }: { data: ResumeData }) {
  const p = data.personal
  const sections = [...data.sections].sort((a, b) => a.order - b.order)

  return (
    <div className="cv-paper flex" style={{ fontSize: 'inherit', lineHeight: 'inherit' }}>
      {/* ── Left Sidebar ────────────────────────────────────────────────────── */}
      <aside
        className="w-[35%] flex-shrink-0 flex flex-col gap-4 p-6 text-white"
        style={{ background: 'var(--cv-primary)' }}
      >
        {/* Photo */}
        {p.photo && (
          <div className="flex justify-center">
            <img
              src={p.photo}
              alt={`${p.firstName} ${p.lastName}`}
              className="w-24 h-24 rounded-full object-cover border-4 border-white/30"
            />
          </div>
        )}

        {/* Name + Title */}
        <div className="text-center">
          <h1 className="text-xl font-bold leading-tight">{p.firstName} {p.lastName}</h1>
          {p.title && <p className="text-sm opacity-80 mt-0.5 font-light">{p.title}</p>}
        </div>

        {/* Contact */}
        {(p.email || p.phone || p.location || p.website || p.linkedin || p.github) && (
          <section>
            <h2 className="text-[9px] font-bold uppercase tracking-[0.18em] mb-2 opacity-60">Contact</h2>
            <ul className="space-y-1.5">
              {p.email    && <li className="flex items-start gap-2 text-xs opacity-90"><Mail    size={11} className="mt-0.5 flex-shrink-0 opacity-70" /><span className="break-all">{p.email}</span></li>}
              {p.phone    && <li className="flex items-start gap-2 text-xs opacity-90"><Phone   size={11} className="mt-0.5 flex-shrink-0 opacity-70" /><span>{p.phone}</span></li>}
              {p.location && <li className="flex items-start gap-2 text-xs opacity-90"><MapPin  size={11} className="mt-0.5 flex-shrink-0 opacity-70" /><span>{p.location}</span></li>}
              {p.website  && <li className="flex items-start gap-2 text-xs opacity-90"><Globe   size={11} className="mt-0.5 flex-shrink-0 opacity-70" /><span className="break-all">{p.website}</span></li>}
              {p.linkedin && <li className="flex items-start gap-2 text-xs opacity-90"><Linkedin size={11} className="mt-0.5 flex-shrink-0 opacity-70" /><span className="break-all">{p.linkedin}</span></li>}
              {p.github   && <li className="flex items-start gap-2 text-xs opacity-90"><Github  size={11} className="mt-0.5 flex-shrink-0 opacity-70" /><span className="break-all">{p.github}</span></li>}
            </ul>
          </section>
        )}

        {/* Skills */}
        {sections.find(s => s.id === 'skills' && s.enabled) && data.skills.length > 0 && (
          <section>
            <h2 className="text-[9px] font-bold uppercase tracking-[0.18em] mb-2.5 opacity-60">Skills</h2>
            <ul className="space-y-2">
              {data.skills.map(sk => (
                <li key={sk.id}>
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-xs opacity-90">{sk.name}</span>
                    <span className="text-[10px] opacity-60">{sk.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${sk.level}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Languages */}
        {sections.find(s => s.id === 'languages' && s.enabled) && data.languages.length > 0 && (
          <section>
            <h2 className="text-[9px] font-bold uppercase tracking-[0.18em] mb-2 opacity-60">Languages</h2>
            <ul className="space-y-1.5">
              {data.languages.map(lang => (
                <li key={lang.id}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs opacity-90">{lang.name}</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(n => (
                        <div
                          key={n}
                          className={`w-2 h-2 rounded-full ${n <= (LANG_DOTS[lang.level] ?? 3) ? 'bg-white' : 'bg-white/25'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] opacity-55">{lang.level}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>

      {/* ── Main Content ────────────────────────────────────────────────────── */}
      <main className="flex-1 p-6 space-y-5">
        {sections.map(sec => {
          if (!sec.enabled) return null

          if (sec.id === 'summary' && data.summary) return (
            <section key="summary" className="cv-section">
              <SectionHeading label="Summary" />
              <p className="text-xs text-slate-600 leading-relaxed">{data.summary}</p>
            </section>
          )

          if (sec.id === 'experience' && data.experience.length > 0) return (
            <section key="experience" className="cv-section">
              <SectionHeading label="Experience" />
              <div className="space-y-4">
                {data.experience.map(exp => (
                  <div key={exp.id} className="cv-exp-item">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800">{exp.position}</h3>
                        <p className="text-xs font-semibold cv-primary-text">{exp.company}</p>
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <p className="text-[10px] text-slate-500">{fmt(exp.startDate)} – {exp.current ? 'Present' : fmt(exp.endDate)}</p>
                        {exp.location && <p className="text-[10px] text-slate-400">{exp.location}</p>}
                      </div>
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
              <SectionHeading label="Education" />
              <div className="space-y-3">
                {data.education.map(edu => (
                  <div key={edu.id} className="cv-exp-item flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                      <p className="text-xs cv-primary-text font-semibold">{edu.institution}</p>
                      {edu.gpa && <p className="text-[10px] text-slate-500 mt-0.5">GPA: {edu.gpa}</p>}
                      {edu.description && <p className="text-[10px] text-slate-500 mt-0.5">{edu.description}</p>}
                    </div>
                    <p className="text-[10px] text-slate-500 flex-shrink-0 ml-4">{fmt(edu.startDate)} – {fmt(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'projects' && data.projects.length > 0) return (
            <section key="projects" className="cv-section">
              <SectionHeading label="Projects" />
              <div className="space-y-3">
                {data.projects.map(proj => (
                  <div key={proj.id} className="cv-exp-item">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold text-slate-800">{proj.name}</h3>
                      {proj.url && <a href={proj.url} className="text-[10px] cv-primary-text ml-3 flex-shrink-0">{proj.url}</a>}
                    </div>
                    {proj.description && <p className="text-xs text-slate-600 mt-0.5">{proj.description}</p>}
                    {proj.technologies && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {proj.technologies.split(',').map(t => t.trim()).filter(Boolean).map(t => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )

          if (sec.id === 'certifications' && data.certifications.length > 0) return (
            <section key="certifications" className="cv-section">
              <SectionHeading label="Certifications" />
              <div className="space-y-2">
                {data.certifications.map(cert => (
                  <div key={cert.id} className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{cert.name}</p>
                      <p className="text-[10px] text-slate-500">{cert.issuer}{cert.credentialId ? ` · ${cert.credentialId}` : ''}</p>
                    </div>
                    <p className="text-[10px] text-slate-500 flex-shrink-0 ml-4">{fmt(cert.date)}</p>
                  </div>
                ))}
              </div>
            </section>
          )

          return null
        })}
      </main>
    </div>
  )
}

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] cv-primary-text">{label}</h2>
      <div className="flex-1 h-px cv-primary-border border-t" />
    </div>
  )
}
