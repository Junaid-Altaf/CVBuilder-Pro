'use client'

import { useResumeStore } from '@/store/resumeStore'
import { Plus, Trash2 }   from 'lucide-react'

export function CertificationsSection() {
  const { data, addCertification, updateCertification, removeCertification } = useResumeStore()

  return (
    <div className="space-y-4">
      {data.certifications.map((cert, idx) => (
        <div key={cert.id} className="border border-slate-200 rounded-xl p-3 space-y-2.5 bg-slate-50/50">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Cert {idx + 1}</p>
            <button onClick={() => removeCertification(cert.id)} className="btn-danger"><Trash2 size={12} /></button>
          </div>

          <div>
            <label className="label">Certification Name</label>
            <input className="input" value={cert.name} onChange={e => updateCertification(cert.id, { name: e.target.value })} placeholder="AWS Solutions Architect" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Issuer</label>
              <input className="input" value={cert.issuer} onChange={e => updateCertification(cert.id, { issuer: e.target.value })} placeholder="Amazon" />
            </div>
            <div>
              <label className="label">Date</label>
              <input className="input" type="month" value={cert.date} onChange={e => updateCertification(cert.id, { date: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Credential ID</label>
              <input className="input text-xs" value={cert.credentialId} onChange={e => updateCertification(cert.id, { credentialId: e.target.value })} placeholder="ABC-123" />
            </div>
            <div>
              <label className="label">URL</label>
              <input className="input text-xs" value={cert.url} onChange={e => updateCertification(cert.id, { url: e.target.value })} placeholder="https://…" />
            </div>
          </div>
        </div>
      ))}

      <button onClick={addCertification} className="btn-secondary w-full justify-center text-xs">
        <Plus size={13} /> Add Certification
      </button>
    </div>
  )
}
