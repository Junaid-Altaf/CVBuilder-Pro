'use client'

import { useState }         from 'react'
import { Download, Printer, RotateCcw, ChevronDown } from 'lucide-react'
import { useResumeStore }   from '@/store/resumeStore'
import { OptimizationBadge }from '@/components/preview/OptimizationScore'
import { printPDF, html2pdfExport } from '@/utils/pdfExport'

const TEMPLATES = [
  { id: 'modern',       label: 'Modern'       },
  { id: 'professional', label: 'Professional' },
  { id: 'minimal',      label: 'Minimal'      },
] as const

const COLORS = [
  { value: '#2563eb', label: 'Blue'   },
  { value: '#059669', label: 'Green'  },
  { value: '#7c3aed', label: 'Purple' },
  { value: '#dc2626', label: 'Red'    },
  { value: '#d97706', label: 'Amber'  },
  { value: '#374151', label: 'Slate'  },
]

export function AppHeader() {
  const { data, setTemplate, updateTheme, resetToSample } = useResumeStore()
  const [exporting, setExporting] = useState(false)
  const [showExportMenu, setShowExportMenu] = useState(false)

  async function handleHtml2pdf() {
    setExporting(true)
    setShowExportMenu(false)
    const name = `${data.personal.firstName}_${data.personal.lastName}_Resume`.replace(/\s+/g, '_')
    await html2pdfExport('cv-preview-root', `${name}.pdf`)
    setExporting(false)
  }

  function handlePrint() {
    setShowExportMenu(false)
    printPDF()
  }

  return (
    <header className="app-header no-print flex items-center justify-between px-5 h-14 bg-surface-900 border-b border-surface-800 flex-shrink-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <span className="text-white font-bold text-lg tracking-tight">
          CV<span className="text-blue-400">Builder</span> Pro
        </span>
        <span className="hidden sm:block text-[10px] font-medium text-emerald-400 bg-emerald-900/60 px-2 py-0.5 rounded-full">
          FREE · Open Source
        </span>
      </div>

      {/* Template Switcher */}
      <div className="flex items-center gap-1.5">
        {TEMPLATES.map(t => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 ${
              data.template === t.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-2" />

        {/* Color Swatches */}
        <div className="flex items-center gap-1.5">
          {COLORS.map(c => (
            <button
              key={c.value}
              title={c.label}
              onClick={() => updateTheme({ primaryColor: c.value })}
              className={`w-5 h-5 rounded-full transition-transform hover:scale-125 ${
                data.theme.primaryColor === c.value ? 'ring-2 ring-white ring-offset-1 ring-offset-surface-900' : ''
              }`}
              style={{ background: c.value }}
            />
          ))}
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* Score Badge */}
        <OptimizationBadge />

        {/* Reset */}
        <button
          onClick={() => { if (confirm('Reset to sample data?')) resetToSample() }}
          className="btn-ghost text-slate-400 hover:text-white"
          title="Reset to sample"
        >
          <RotateCcw size={14} />
        </button>

        {/* Export */}
        <div className="relative">
          <div className="flex items-stretch">
            <button
              onClick={handlePrint}
              disabled={exporting}
              className="btn-primary rounded-r-none border-r border-blue-500 pr-3"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Print PDF</span>
            </button>
            <button
              onClick={() => setShowExportMenu(v => !v)}
              className="btn-primary rounded-l-none px-2"
            >
              <ChevronDown size={12} />
            </button>
          </div>

          {showExportMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-paper border border-slate-100 overflow-hidden z-50 animate-slide-down">
              <button
                onClick={handlePrint}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50"
              >
                <Printer size={14} className="text-slate-400" />
                <div className="text-left">
                  <p className="font-medium">Print / Save PDF</p>
                  <p className="text-[11px] text-slate-400">Best quality · selectable text</p>
                </div>
              </button>
              <div className="border-t border-slate-100" />
              <button
                onClick={handleHtml2pdf}
                disabled={exporting}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <Download size={14} className="text-slate-400" />
                <div className="text-left">
                  <p className="font-medium">{exporting ? 'Generating…' : 'Download .pdf file'}</p>
                  <p className="text-[11px] text-slate-400">Single file · offline friendly</p>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Close export menu on outside click */}
      {showExportMenu && (
        <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)} />
      )}
    </header>
  )
}
