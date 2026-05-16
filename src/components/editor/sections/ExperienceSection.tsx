'use client'

import { useResumeStore } from '@/store/resumeStore'
import { Plus, Trash2, ListPlus } from 'lucide-react'

export function ExperienceSection() {
  const { data, addExperience, updateExperience, removeExperience,
    addAchievement, updateAchievement, removeAchievement } = useResumeStore()

  return (
    <div className="space-y-4">
      {data.experience.map((exp, idx) => (
        <div key={exp.id} className="border border-slate-200 rounded-xl p-3 space-y-2.5 bg-slate-50/50">
          {/* Header row */}
          <div className="flex items-center justify-between mb-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Position {idx + 1}
            </p>
            <button onClick={() => removeExperience(exp.id)} className="btn-danger">
              <Trash2 size={12} />
            </button>
          </div>

          {/* Company / Position */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Company</label>
              <input className="input" value={exp.company} onChange={e => updateExperience(exp.id, { company: e.target.value })} placeholder="Acme Corp" />
            </div>
            <div>
              <label className="label">Position</label>
              <input className="input" value={exp.position} onChange={e => updateExperience(exp.id, { position: e.target.value })} placeholder="Senior Engineer" />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="label">Location</label>
            <input className="input" value={exp.location} onChange={e => updateExperience(exp.id, { location: e.target.value })} placeholder="New York, NY" />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Start Date</label>
              <input className="input" type="month" value={exp.startDate} onChange={e => updateExperience(exp.id, { startDate: e.target.value })} />
            </div>
            <div>
              <label className="label">End Date</label>
              <input
                className="input"
                type="month"
                value={exp.current ? '' : exp.endDate}
                disabled={exp.current}
                onChange={e => updateExperience(exp.id, { endDate: e.target.value })}
              />
            </div>
          </div>

          {/* Currently working here */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={exp.current}
              onChange={e => updateExperience(exp.id, { current: e.target.checked, endDate: '' })}
              className="accent-blue-600 w-4 h-4 rounded"
            />
            <span className="text-xs text-slate-600">Currently working here</span>
          </label>

          {/* Achievements */}
          <div className="space-y-1.5">
            <p className="label">Achievement Bullets</p>
            {exp.achievements.map(ach => (
              <div key={ach.id} className="flex items-center gap-1.5">
                <span className="text-blue-500 text-lg leading-none mt-0.5">▪</span>
                <input
                  className="input flex-1 text-xs"
                  value={ach.text}
                  onChange={e => updateAchievement(exp.id, ach.id, e.target.value)}
                  placeholder="Reduced API response time by 40%…"
                />
                <button onClick={() => removeAchievement(exp.id, ach.id)} className="btn-danger flex-shrink-0">
                  <Trash2 size={11} />
                </button>
              </div>
            ))}
            <button
              onClick={() => addAchievement(exp.id)}
              className="btn-ghost text-blue-600 text-xs w-full justify-center border border-dashed border-blue-200 rounded-lg py-1.5"
            >
              <ListPlus size={13} /> Add bullet
            </button>
          </div>
        </div>
      ))}

      <button onClick={addExperience} className="btn-secondary w-full justify-center text-xs">
        <Plus size={13} /> Add Experience
      </button>
    </div>
  )
}
