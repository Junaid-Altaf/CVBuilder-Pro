'use client'

import { useResumeStore } from '@/store/resumeStore'
import type { FontFamily, FontSize, LineSpacing } from '@/types/resume'

const PRIMARY_COLORS = [
  { value: '#2563eb', label: 'Blue'    },
  { value: '#059669', label: 'Green'   },
  { value: '#7c3aed', label: 'Purple'  },
  { value: '#dc2626', label: 'Red'     },
  { value: '#d97706', label: 'Amber'   },
  { value: '#0891b2', label: 'Cyan'    },
  { value: '#db2777', label: 'Pink'    },
  { value: '#374151', label: 'Slate'   },
]

const ACCENT_COLORS = [
  { value: '#7c3aed', label: 'Purple' },
  { value: '#2563eb', label: 'Blue'   },
  { value: '#059669', label: 'Green'  },
  { value: '#d97706', label: 'Amber'  },
  { value: '#db2777', label: 'Pink'   },
  { value: '#374151', label: 'Slate'  },
]

const FONT_FAMILIES: { value: FontFamily; label: string; preview: string }[] = [
  { value: 'inter',        label: 'Inter',        preview: 'Modern sans-serif'  },
  { value: 'merriweather', label: 'Merriweather',  preview: 'Classic serif'      },
  { value: 'roboto',       label: 'Roboto',        preview: 'Geometric sans'     },
]

const FONT_SIZES: { value: FontSize; label: string }[] = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large'  },
]

const SPACINGS: { value: LineSpacing; label: string }[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'normal',  label: 'Normal'  },
  { value: 'relaxed', label: 'Relaxed' },
]

export function ThemeCustomizer() {
  const { data, updateTheme } = useResumeStore()
  const { theme } = data

  return (
    <div className="space-y-5">
      {/* Primary colour */}
      <section>
        <p className="label mb-2">Primary Colour</p>
        <div className="flex flex-wrap gap-2">
          {PRIMARY_COLORS.map(c => (
            <button
              key={c.value}
              title={c.label}
              onClick={() => updateTheme({ primaryColor: c.value })}
              className={`w-7 h-7 rounded-full transition-transform hover:scale-110 ${
                theme.primaryColor === c.value ? 'ring-2 ring-offset-2 ring-blue-600' : ''
              }`}
              style={{ background: c.value }}
            />
          ))}
        </div>
        {/* Custom colour input */}
        <label className="flex items-center gap-2 mt-2">
          <input
            type="color"
            value={theme.primaryColor}
            onChange={e => updateTheme({ primaryColor: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent p-0"
          />
          <span className="text-xs text-slate-500">Custom colour</span>
          <span className="text-xs font-mono text-slate-400">{theme.primaryColor}</span>
        </label>
      </section>

      {/* Accent colour */}
      <section>
        <p className="label mb-2">Accent Colour</p>
        <div className="flex flex-wrap gap-2">
          {ACCENT_COLORS.map(c => (
            <button
              key={c.value}
              title={c.label}
              onClick={() => updateTheme({ accentColor: c.value })}
              className={`w-7 h-7 rounded-full transition-transform hover:scale-110 ${
                theme.accentColor === c.value ? 'ring-2 ring-offset-2 ring-purple-600' : ''
              }`}
              style={{ background: c.value }}
            />
          ))}
        </div>
      </section>

      {/* Font family */}
      <section>
        <p className="label mb-2">Font Family</p>
        <div className="space-y-2">
          {FONT_FAMILIES.map(f => (
            <label
              key={f.value}
              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                theme.fontFamily === f.value
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <input
                type="radio"
                name="fontFamily"
                value={f.value}
                checked={theme.fontFamily === f.value}
                onChange={() => updateTheme({ fontFamily: f.value })}
                className="accent-blue-600"
              />
              <div>
                <p className="text-sm font-semibold text-slate-700">{f.label}</p>
                <p className="text-[11px] text-slate-400">{f.preview}</p>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Font size */}
      <section>
        <p className="label mb-2">Font Size</p>
        <div className="flex gap-2">
          {FONT_SIZES.map(s => (
            <button
              key={s.value}
              onClick={() => updateTheme({ fontSize: s.value })}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-all ${
                theme.fontSize === s.value
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* Line spacing */}
      <section>
        <p className="label mb-2">Line Spacing</p>
        <div className="flex gap-2">
          {SPACINGS.map(s => (
            <button
              key={s.value}
              onClick={() => updateTheme({ lineSpacing: s.value })}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-all ${
                theme.lineSpacing === s.value
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
