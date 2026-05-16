'use client'

import { useResumeStore } from '@/store/resumeStore'
import { Plus, Trash2 }   from 'lucide-react'

export function SkillsSection() {
  const { data, addSkill, updateSkill, removeSkill } = useResumeStore()

  return (
    <div className="space-y-3">
      {data.skills.map(sk => (
        <div key={sk.id} className="flex items-start gap-2">
          <div className="flex-1 space-y-1.5">
            <div className="flex gap-2">
              <input
                className="input flex-1 text-xs"
                value={sk.name}
                onChange={e => updateSkill(sk.id, { name: e.target.value })}
                placeholder="React"
              />
              <input
                className="input w-20 text-xs"
                value={sk.category}
                onChange={e => updateSkill(sk.id, { category: e.target.value })}
                placeholder="Category"
              />
            </div>
            {/* Level slider */}
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={sk.level}
                onChange={e => updateSkill(sk.id, { level: Number(e.target.value) })}
                className="flex-1 accent-blue-600 h-1.5"
              />
              <span className="text-[11px] font-mono text-slate-500 w-8 text-right">{sk.level}%</span>
            </div>
            {/* Visual bar */}
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full cv-skill-bar-fill"
                style={{ width: `${sk.level}%` }}
              />
            </div>
          </div>
          <button onClick={() => removeSkill(sk.id)} className="btn-danger mt-1"><Trash2 size={12} /></button>
        </div>
      ))}

      <button onClick={addSkill} className="btn-secondary w-full justify-center text-xs">
        <Plus size={13} /> Add Skill
      </button>
    </div>
  )
}
