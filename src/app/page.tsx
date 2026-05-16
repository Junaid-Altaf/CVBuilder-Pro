'use client'

import { AppHeader }    from '@/components/AppHeader'
import { EditorPanel }  from '@/components/editor/EditorPanel'
import { PreviewPanel } from '@/components/preview/PreviewPanel'

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-100">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <EditorPanel />
        <PreviewPanel />
      </div>
    </div>
  )
}
