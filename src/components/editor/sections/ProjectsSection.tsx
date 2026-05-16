'use client'

import { useResumeStore } from '@/store/resumeStore'
import { Plus, Trash2 }   from 'lucide-react'

export function ProjectsSection() {
  const { data, addProject, updateProject, removeProject } = useResumeStore()

  return (
    <div className="space-y-4">
      {data.projects.map((proj, idx) => (
        <div key={proj.id} className="border border-slate-200 rounded-xl p-3 space-y-2.5 bg-slate-50/50">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Project {idx + 1}</p>
            <button onClick={() => removeProject(proj.id)} className="btn-danger"><Trash2 size={12} /></button>
          </div>

          <div>
            <label className="label">Project Name</label>
            <input className="input" value={proj.name} onChange={e => updateProject(proj.id, { name: e.target.value })} placeholder="My Awesome App" />
          </div>

          <div>
            <label className="label">Description</label>
            <textarea className="input text-xs min-h-[72px]" value={proj.description} onChange={e => updateProject(proj.id, { description: e.target.value })} placeholder="What it does, impact, key features…" />
          </div>

          <div>
            <label className="label">Technologies (comma-separated)</label>
            <input className="input text-xs" value={proj.technologies} onChange={e => updateProject(proj.id, { technologies: e.target.value })} placeholder="React, Node.js, PostgreSQL" />
          </div>

          <div>
            <label className="label">URL</label>
            <input className="input text-xs" value={proj.url} onChange={e => updateProject(proj.id, { url: e.target.value })} placeholder="github.com/you/project" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Start</label>
              <input className="input" type="month" value={proj.startDate} onChange={e => updateProject(proj.id, { startDate: e.target.value })} />
            </div>
            <div>
              <label className="label">End</label>
              <input className="input" type="month" value={proj.endDate} onChange={e => updateProject(proj.id, { endDate: e.target.value })} />
            </div>
          </div>
        </div>
      ))}

      <button onClick={addProject} className="btn-secondary w-full justify-center text-xs">
        <Plus size={13} /> Add Project
      </button>
    </div>
  )
}
