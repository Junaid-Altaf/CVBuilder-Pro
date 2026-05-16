'use client'

import { useRef }           from 'react'
import { useResumeStore }   from '@/store/resumeStore'
import { Camera }           from 'lucide-react'

export function PersonalSection() {
  const { data, updatePersonal } = useResumeStore()
  const p = data.personal
  const photoRef = useRef<HTMLInputElement>(null)

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => updatePersonal({ photo: ev.target?.result as string })
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-3">
      {/* Photo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => photoRef.current?.click()}
          className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-dashed border-slate-300 hover:border-blue-400 transition-colors flex-shrink-0"
        >
          {p.photo
            ? <img src={p.photo} alt="Profile" className="w-full h-full object-cover" />
            : <Camera size={20} className="text-slate-400 m-auto" />
          }
        </button>
        <div>
          <p className="text-xs font-semibold text-slate-600">Profile Photo</p>
          <p className="text-[11px] text-slate-400">Recommended: square, 200×200 px</p>
          <button
            onClick={() => photoRef.current?.click()}
            className="text-[11px] text-blue-600 hover:underline mt-0.5"
          >
            {p.photo ? 'Change' : 'Upload'}
          </button>
          {p.photo && (
            <button
              onClick={() => updatePersonal({ photo: '' })}
              className="text-[11px] text-red-500 hover:underline ml-2"
            >
              Remove
            </button>
          )}
        </div>
        <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
      </div>

      {/* Name row */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="label">First Name</label>
          <input className="input" value={p.firstName} onChange={e => updatePersonal({ firstName: e.target.value })} placeholder="Alex" />
        </div>
        <div>
          <label className="label">Last Name</label>
          <input className="input" value={p.lastName}  onChange={e => updatePersonal({ lastName:  e.target.value })} placeholder="Johnson" />
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="label">Job Title</label>
        <input className="input" value={p.title} onChange={e => updatePersonal({ title: e.target.value })} placeholder="Senior Software Engineer" />
      </div>

      {/* Contact */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={p.email} onChange={e => updatePersonal({ email: e.target.value })} placeholder="alex@email.com" />
        </div>
        <div>
          <label className="label">Phone</label>
          <input className="input" type="tel" value={p.phone} onChange={e => updatePersonal({ phone: e.target.value })} placeholder="+1 555 000 0000" />
        </div>
      </div>

      <div>
        <label className="label">Location</label>
        <input className="input" value={p.location} onChange={e => updatePersonal({ location: e.target.value })} placeholder="New York, NY" />
      </div>

      {/* Online */}
      <div>
        <label className="label">Website</label>
        <input className="input" value={p.website} onChange={e => updatePersonal({ website: e.target.value })} placeholder="alexjohnson.dev" />
      </div>
      <div>
        <label className="label">LinkedIn</label>
        <input className="input" value={p.linkedin} onChange={e => updatePersonal({ linkedin: e.target.value })} placeholder="linkedin.com/in/alexjohnson" />
      </div>
      <div>
        <label className="label">GitHub</label>
        <input className="input" value={p.github} onChange={e => updatePersonal({ github: e.target.value })} placeholder="github.com/alexjohnson" />
      </div>
    </div>
  )
}
