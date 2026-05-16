'use client'

import { useResumeStore }      from '@/store/resumeStore'
import { SectionCard }         from './SectionCard'
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext, useSortable, verticalListSortingStrategy, arrayMove,
} from '@dnd-kit/sortable'
import { CSS }      from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import type { SectionId } from '@/types/resume'

interface DraggableSectionListProps {
  sectionIcons:      Record<SectionId, React.ReactNode>
  sectionComponents: Record<SectionId, React.FC>
}

interface SortableItemProps {
  id:         SectionId
  icon:       React.ReactNode
  label:      string
  enabled:    boolean
  onToggle:   () => void
  children:   React.ReactNode
}

function SortableItem({ id, icon, label, enabled, onToggle, children }: SortableItemProps) {
  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging,
  } = useSortable({ id })

  const style = {
    transform:  CSS.Transform.toString(transform),
    transition,
    opacity:    isDragging ? 0.5 : 1,
  }

  const dragHandle = (
    <span
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors flex-shrink-0"
    >
      <GripVertical size={14} />
    </span>
  )

  return (
    <div ref={setNodeRef} style={style}>
      <SectionCard title={label} icon={icon} enabled={enabled} onToggle={onToggle} dragHandle={dragHandle}>
        {children}
      </SectionCard>
    </div>
  )
}

const SECTION_LABELS: Record<SectionId, string> = {
  summary:        'Summary',
  experience:     'Work Experience',
  education:      'Education',
  skills:         'Skills',
  languages:      'Languages',
  certifications: 'Certifications',
  projects:       'Projects',
}

export function DraggableSectionList({ sectionIcons, sectionComponents }: DraggableSectionListProps) {
  const { data, reorderSections, toggleSection } = useResumeStore()

  const sorted = [...data.sections].sort((a, b) => a.order - b.order)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIdx = sorted.findIndex(s => s.id === active.id)
    const newIdx = sorted.findIndex(s => s.id === over.id)
    const reordered = arrayMove(sorted, oldIdx, newIdx).map((s, i) => ({ ...s, order: i }))
    reorderSections(reordered)
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={sorted.map(s => s.id)} strategy={verticalListSortingStrategy}>
        {sorted.map(sec => {
          const SectionComp = sectionComponents[sec.id]
          return (
            <SortableItem
              key={sec.id}
              id={sec.id}
              icon={sectionIcons[sec.id]}
              label={SECTION_LABELS[sec.id]}
              enabled={sec.enabled}
              onToggle={() => toggleSection(sec.id)}
            >
              <SectionComp />
            </SortableItem>
          )
        })}
      </SortableContext>
    </DndContext>
  )
}
