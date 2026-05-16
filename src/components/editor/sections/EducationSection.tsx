'use client'

import { useResumeStore } from '@/store/resumeStore'
import { Plus, Trash2 } from 'lucide-react'

export function EducationSection() {
  const { data, addEducation, updateEducation, removeEducation } = useResumeStore()

  return (
    <div className="space-y-4">
      {data.education.map((edu, idx) => (
        <div key={edu.id} className="border border-slate-200 rounded-xl p-3 space-y-2.5 bg-slate-50/50">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Entry {idx + 1}</p>
            <button onClick={() => removeEducation(edu.id)} className="btn-danger"><Trash2 size={12} /></button>
          </div>

          <div>
            <label className="label">Institution</label>
            <input className="input" value={edu.institution} onChange={e => updateEducation(edu.id, { institution: e.target.value })} placeholder="MIT" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Degree</label>
              <input className="input" value={edu.degree} onChange={e => updateEducation(edu.id, { degree: e.target.value })} placeholder="B.Sc." />
            </div>
            <div>
              <label className="label">Field of Study</label>
              <input className="input" value={edu.field} onChange={e => updateEducation(edu.id, { field: e.target.value })} placeholder="Computer Science" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Start</label>
              <input className="input" type="month" value={edu.startDate} onChange={e => updateEducation(edu.id, { startDate: e.target.value })} />
            </div>
            <div>
              <label className="label">End</label>
              <input className="input" type="month" value={edu.endDate} onChange={e => updateEducation(edu.id, { endDate: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="label">GPA (optional)</label>
            <input className="input" value={edu.gpa} onChange={e => updateEducation(edu.id, { gpa: e.target.value })} placeholder="3.9/4.0" />
          </div>

          <div>
            <label className="label">Notes / Honours (optional)</label>
            <textarea className="input text-xs min-h-[60px]" value={edu.description} onChange={e => updateEducation(edu.id, { description: e.target.value })} placeholder="Dean's List, relevant coursework…" />
          </div>
        </div>
      ))}

      <button onClick={addEducation} className="btn-secondary w-full justify-center text-xs">
        <Plus size={13} /> Add Education
      </button>
    </div>
  )
}
