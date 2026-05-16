'use client'

import { useState }              from 'react'
import { useResumeStore }        from '@/store/resumeStore'
import { ModernTemplate }        from './templates/ModernTemplate'
import { ProfessionalTemplate }  from './templates/ProfessionalTemplate'
import { MinimalTemplate }       from './templates/MinimalTemplate'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'

const ZOOM_STEPS = [40, 55, 70, 85, 100, 115, 130, 150]
const DEFAULT_ZOOM = 85

export function PreviewPanel() {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM)
  const data = useResumeStore(s => s.data)

  function zoomIn()  { setZoom(z => ZOOM_STEPS[Math.min(ZOOM_STEPS.indexOf(z) + 1, ZOOM_STEPS.length - 1)]) }
  function zoomOut() { setZoom(z => ZOOM_STEPS[Math.max(ZOOM_STEPS.indexOf(z) - 1, 0)]) }

  const TemplateComp =
    data.template === 'professional' ? ProfessionalTemplate :
    data.template === 'minimal'      ? MinimalTemplate :
    ModernTemplate

  return (
    <div className="preview-panel flex-1 flex flex-col overflow-hidden bg-slate-200">
      {/* Toolbar */}
      <div className="preview-toolbar no-print flex items-center justify-between px-4 py-2 bg-white border-b border-slate-200 flex-shrink-0">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
          Live Preview
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={zoomOut}
            disabled={zoom === ZOOM_STEPS[0]}
            className="btn-ghost disabled:opacity-40"
          >
            <ZoomOut size={14} />
          </button>
          <span className="text-xs font-mono text-slate-500 w-10 text-center">{zoom}%</span>
          <button
            onClick={zoomIn}
            disabled={zoom === ZOOM_STEPS[ZOOM_STEPS.length - 1]}
            className="btn-ghost disabled:opacity-40"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoom(DEFAULT_ZOOM)}
            className="btn-ghost"
            title="Reset zoom"
          >
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      {/* Scrollable viewport */}
      <div className="flex-1 overflow-auto">
        {/* Paper wrapper — centred, correct A4 size */}
        <div
          className="mx-auto"
          style={{
            width:         794,
            transformOrigin: 'top center',
            transform:     `scale(${zoom / 100})`,
            marginBottom:  zoom < 100 ? `calc((${zoom / 100} - 1) * 1123px)` : undefined,
          }}
        >
          {/* The actual CV paper — this is what gets captured for PDF */}
          <div
            id="cv-preview-root"
            className="cv-paper shadow-paper"
            data-font={data.theme.fontFamily}
            data-fsize={data.theme.fontSize}
            data-spacing={data.theme.lineSpacing}
            style={{
              '--cv-primary': data.theme.primaryColor,
              '--cv-accent':  data.theme.accentColor,
            } as React.CSSProperties}
          >
            <TemplateComp data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}
