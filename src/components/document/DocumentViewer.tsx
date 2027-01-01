import type { ReactNode } from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { A4Page } from './A4Page'
import type { DocumentPage } from './A4Page'
import { DocumentSidebar } from './DocumentSidebar'
import { DocumentToolbar } from './DocumentToolbar'
import './viewer.css'

const a4Width = 210 * 96 / 25.4

export function DocumentViewer({ title, pages, pdfFile, sidebarOptions, showContents = true }: {
  title: string
  pages: readonly DocumentPage[]
  pdfFile: string
  sidebarOptions?: ReactNode
  showContents?: boolean
}) {
  const paper = useRef<HTMLDivElement>(null)
  const initialFragment = useRef(location.hash)
  const [fit, setFit] = useState(1)
  const [active, setActive] = useState(pages[0]?.id ?? '')
  const hasPages = pages.length > 0

  useLayoutEffect(() => {
    const region = paper.current
    if (!region) return
    const style = getComputedStyle(region)
    const width = region.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    setFit(Math.min(1, width / a4Width))
    const observer = new ResizeObserver(([entry]) => {
      setFit(Math.min(1, entry.contentRect.width / a4Width))
      if (initialFragment.current) {
        const fragment = initialFragment.current
        initialFragment.current = ''
        requestAnimationFrame(() => document.getElementById(fragment.slice(1))?.scrollIntoView())
      }
    })
    observer.observe(region)
    return () => observer.disconnect()
  }, [hasPages])

  useEffect(() => {
    const region = paper.current
    if (!region || !showContents) return
    const sheets = Array.from(region.querySelectorAll<HTMLElement>('.document-sheet'))
    let frame = 0
    function update() {
      frame = 0
      const marker = Math.min(window.innerHeight * 0.35, 220)
      const atEnd = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = (atEnd ? undefined : sheets.find((sheet) => sheet.getBoundingClientRect().bottom > marker)) ?? sheets.at(-1)
      if (current) setActive(current.id)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(region)
    schedule()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [pages, showContents])

  return (
    <main className="document-viewer">
      <DocumentSidebar title={title} pages={pages} active={active} options={sidebarOptions} showContents={showContents} />
      {hasPages && (
        <>
          <DocumentToolbar pdfFile={pdfFile} />
          <div className="document-paper" ref={paper} tabIndex={0} role="region" aria-label="A4 문서">
            <div className="document-stack" style={{ '--document-zoom': fit } as CSSProperties}>
              {pages.map((page, index) => <A4Page key={page.id} page={page} number={index + 1} />)}
            </div>
          </div>
        </>
      )}
    </main>
  )
}
