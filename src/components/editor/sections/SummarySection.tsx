'use client'

import { useResumeStore } from '@/store/resumeStore'

const MAX = 600

export function SummarySection() {
  const { data, updateSummary } = useResumeStore()
  const len = data.summary.length
  const pct = Math.min((len / MAX) * 100, 100)

  return (
    <div className="space-y-1.5">
      <textarea
        className="input min-h-[120px]"
        value={data.summary}
        onChange={e => updateSummary(e.target.value)}
        placeholder="Write 2–3 sentences about your experience, key skills, and career goals..."
        maxLength={MAX}
      />
      <div className="flex items-center justify-between">
        <p className="text-[11px] text-slate-400">
          {len < 80 ? 'Too short — aim for 150+ characters' : len < 150 ? 'Good — keep going!' : '✓ Great length'}
        </p>
        <p className={`text-[11px] font-mono ${len > MAX * 0.9 ? 'text-amber-500' : 'text-slate-400'}`}>
          {len}/{MAX}
        </p>
      </div>
      {/* Progress bar */}
      <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width:      `${pct}%`,
            background: len >= 150 ? '#16a34a' : len >= 80 ? '#ca8a04' : '#ef4444',
          }}
        />
      </div>
    </div>
  )
}
