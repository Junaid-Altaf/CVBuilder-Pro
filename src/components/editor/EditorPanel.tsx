'use client'

import { useResumeStore } from '@/store/resumeStore'
import { User, FileText, Briefcase, GraduationCap, Zap, Globe2, Award, FolderGit2 } from 'lucide-react'
import { PersonalSection }        from './sections/PersonalSection'
import { SummarySection }         from './sections/SummarySection'
import { ExperienceSection }      from './sections/ExperienceSection'
import { EducationSection }       from './sections/EducationSection'
import { SkillsSection }          from './sections/SkillsSection'
import { LanguagesSection }       from './sections/LanguagesSection'
import { CertificationsSection }  from './sections/CertificationsSection'
import { ProjectsSection }        from './sections/ProjectsSection'
import { ThemeCustomizer }        from './ThemeCustomizer'
import { DraggableSectionList }   from './DraggableSectionList'
import { SectionCard }            from './SectionCard'
import type { SectionId }         from '@/types/resume'
import { useState }               from 'react'

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  summary:        <FileText  size={14} />,
  experience:     <Briefcase size={14} />,
  education:      <GraduationCap size={14} />,
  skills:         <Zap       size={14} />,
  languages:      <Globe2    size={14} />,
  certifications: <Award     size={14} />,
  projects:       <FolderGit2 size={14} />,
}

const SECTION_COMPONENTS: Record<SectionId, React.FC> = {
  summary:        SummarySection,
  experience:     ExperienceSection,
  education:      EducationSection,
  skills:         SkillsSection,
  languages:      LanguagesSection,
  certifications: CertificationsSection,
  projects:       ProjectsSection,
}

export function EditorPanel() {
  const [tab, setTab] = useState<'content' | 'design'>('content')

  return (
    <aside className="editor-panel no-print flex flex-col w-[360px] flex-shrink-0 bg-slate-50 border-r border-slate-200 overflow-hidden">
      {/* Tab row */}
      <div className="flex border-b border-slate-200 bg-white px-4 pt-3">
        {(['content', 'design'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors duration-150 ${
              tab === t
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {tab === 'content' ? (
          <>
            {/* Personal always on top */}
            <SectionCard title="Personal Info" icon={<User size={14} />} defaultOpen>
              <PersonalSection />
            </SectionCard>

            {/* Draggable ordered sections */}
            <DraggableSectionList sectionIcons={SECTION_ICONS} sectionComponents={SECTION_COMPONENTS} />
          </>
        ) : (
          <ThemeCustomizer />
        )}
      </div>
    </aside>
  )
}
