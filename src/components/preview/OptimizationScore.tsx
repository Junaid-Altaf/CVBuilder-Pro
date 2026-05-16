'use client'

import { useState }         from 'react'
import { useResumeStore }   from '@/store/resumeStore'
import { calculateScore }   from '@/utils/optimizer'
import { CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react'

// ── Inline badge shown in the header ─────────────────────────────────────────
export function OptimizationBadge() {
  const [open, setOpen] = useState(false)
  const data = useResumeStore(s => s.data)
  const result = calculateScore(data)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        title="Resume score"
      >
        {/* Circular progress */}
        <svg width="28" height="28" viewBox="0 0 28 28">
          <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
          <circle
            cx="14" cy="14" r="11" fill="none"
            stroke={result.color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${(result.score / 100) * 69.1} 69.1`}
            transform="rotate(-90 14 14)"
            style={{ transition: 'stroke-dasharray 0.6s ease' }}
          />
          <text x="14" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="white">
            {result.grade}
          </text>
        </svg>
        <div className="text-left hidden sm:block">
          <p className="text-[10px] text-white/60 leading-none">Resume Score</p>
          <p className="text-xs font-bold text-white">{result.score}/100</p>
        </div>
        {open ? <ChevronUp size={12} className="text-white/60" /> : <ChevronDown size={12} className="text-white/60" />}
      </button>

      {/* Dropdown panel */}
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-paper-lg border border-slate-100 z-50 overflow-hidden animate-slide-down">
            {/* Panel header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-slate-800">Resume Score</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Based on ATS best practices</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold" style={{ color: result.color }}>{result.score}</span>
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: result.color }}
                >
                  {result.grade}
                </span>
              </div>
            </div>

            {/* Score bar */}
            <div className="px-5 py-2">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${result.score}%`, background: result.color }}
                />
              </div>
            </div>

            {/* Items */}
            <ul className="px-3 py-2 space-y-0.5 max-h-72 overflow-y-auto">
              {result.items.map(item => (
                <li key={item.label} className="flex items-start gap-3 px-2 py-2 rounded-xl hover:bg-slate-50">
                  {item.ok
                    ? <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                    : <XCircle      size={15} className="text-slate-300 flex-shrink-0 mt-0.5" />
                  }
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium ${item.ok ? 'text-slate-700' : 'text-slate-500'}`}>{item.label}</p>
                    {!item.ok && <p className="text-[10px] text-slate-400 mt-0.5">{item.tip}</p>}
                  </div>
                  <span className={`text-[11px] font-mono font-bold flex-shrink-0 ${item.ok ? 'text-emerald-500' : 'text-slate-300'}`}>
                    {item.earned}/{item.max}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
