'use client'

import { useState, ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface SectionCardProps {
  title:      string
  icon:       ReactNode
  enabled?:   boolean
  onToggle?:  () => void
  dragHandle?: ReactNode
  children:   ReactNode
  defaultOpen?: boolean
}

export function SectionCard({
  title, icon, enabled = true, onToggle, dragHandle, children, defaultOpen = false,
}: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={`card mb-2 transition-opacity duration-200 ${!enabled ? 'opacity-50' : ''}`}>
      {/* Header row */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        {dragHandle}

        <button
          onClick={() => setOpen(v => !v)}
          className="flex items-center gap-2 flex-1 min-w-0 text-left group"
        >
          <span className="text-slate-400 group-hover:text-blue-500 transition-colors">{icon}</span>
          <span className="text-xs font-semibold text-slate-700 truncate">{title}</span>
          <ChevronDown
            size={14}
            className={`ml-auto text-slate-400 transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {onToggle && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggle() }}
            title={enabled ? 'Hide section' : 'Show section'}
            className={`w-9 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${
              enabled ? 'bg-blue-600' : 'bg-slate-200'
            }`}
          >
            <span
              className={`block w-3.5 h-3.5 bg-white rounded-full shadow transition-transform duration-200 mx-0.5 ${
                enabled ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        )}
      </div>

      {/* Collapsible body */}
      {open && (
        <div className="border-t border-slate-100 px-3 py-3 space-y-3 animate-slide-down">
          {children}
        </div>
      )}
    </div>
  )
}
