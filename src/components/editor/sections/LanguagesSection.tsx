'use client'

import { useResumeStore }   from '@/store/resumeStore'
import { Plus, Trash2 }     from 'lucide-react'
import type { LanguageLevel } from '@/types/resume'

const LEVELS: LanguageLevel[] = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic', 'Beginner']

export function LanguagesSection() {
  const { data, addLanguage, updateLanguage, removeLanguage } = useResumeStore()

  return (
    <div className="space-y-2">
      {data.languages.map(lang => (
        <div key={lang.id} className="flex items-center gap-2">
          <input
            className="input flex-1 text-xs"
            value={lang.name}
            onChange={e => updateLanguage(lang.id, { name: e.target.value })}
            placeholder="English"
          />
          <select
            className="input w-32 text-xs"
            value={lang.level}
            onChange={e => updateLanguage(lang.id, { level: e.target.value as LanguageLevel })}
          >
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <button onClick={() => removeLanguage(lang.id)} className="btn-danger"><Trash2 size={12} /></button>
        </div>
      ))}

      <button onClick={addLanguage} className="btn-secondary w-full justify-center text-xs">
        <Plus size={13} /> Add Language
      </button>
    </div>
  )
}
