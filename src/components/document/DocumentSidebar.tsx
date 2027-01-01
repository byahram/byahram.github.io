import type { ReactNode } from 'react'
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { DocumentPage } from './A4Page'

type ContentsEntry = { page: DocumentPage; number: number }
type ContentsSection = ContentsEntry & { children: ContentsEntry[] }

function getContents(pages: readonly DocumentPage[]): ContentsSection[] {
  const groups = new Map<string, ContentsSection>()
  const sections: ContentsSection[] = []

  pages.forEach((page, index) => {
    if (page.tocPageId) return

    const entry = { page, number: index + 1 }
    const group = page.contentsGroup
    const section = group ? groups.get(group) : undefined
    if (section) {
      section.children.push(entry)
      return
    }

    const top = { ...entry, children: [] }
    if (group) groups.set(group, top)
    sections.push(top)
  })

  return sections
}

export function DocumentSidebar({ title, pages, active, options, showContents }: {
  title: string
  pages: readonly DocumentPage[]
  active: string
  options?: ReactNode
  showContents: boolean
}) {
  const sidebar = useRef<HTMLElement>(null)
  const prefix = useId()
  const [expanded, setExpanded] = useState<string>()
  const [fitsViewport, setFitsViewport] = useState(true)
  const activePage = pages.find((page) => page.id === active)
  const activeEntry = activePage?.tocPageId ?? active
  const sections = showContents ? getContents(pages) : []

  useEffect(() => {
    const element = sidebar.current
    if (!showContents || !element) return

    function updateSticky() {
      if (element) setFitsViewport(element.offsetHeight + 48 <= window.innerHeight)
    }

    const observer = new ResizeObserver(updateSticky)
    observer.observe(element)
    window.addEventListener('resize', updateSticky)
    updateSticky()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateSticky)
    }
  }, [showContents])

  function renderEntry({ page, number }: ContentsEntry, inActiveSection = false) {
    return (
      <a href={`#${page.id}`} title={page.title}
        aria-current={activeEntry === page.id ? 'location' : undefined}
        data-active-section={inActiveSection || undefined}
        onClick={() => document.getElementById(page.id)?.focus({ preventScroll: true })}>
        <span className="document-contents-text">{page.tocLabel ?? page.title}</span>
        <span className="document-contents-number">{String(number).padStart(2, '0')}</span>
      </a>
    )
  }

  return (
    <aside className="document-sidebar" ref={sidebar} data-contents-fits={fitsViewport}>
      <a className="back-link" href="/" lang="en"><ArrowLeft aria-hidden="true" size={16} /> Back to home</a>
      <h1 lang="en">{title}.</h1>
      <p className="document-byline" lang="en">Ahram Kim <span>· {new Date().getFullYear()}</span></p>
      {options}
      {sections.length > 0 && (
        <nav className="document-contents" aria-labelledby={`${prefix}-contents`}>
          <p id={`${prefix}-contents`} className="document-sidebar-label" lang="en">Contents</p>
          <ol>
            {sections.map((section) => {
              const { page, children } = section
              if (!children.length) return <li key={page.id}>{renderEntry(section)}</li>

              const open = expanded === page.id
              const groupId = `${prefix}-${page.id}`
              const inActiveSection = activePage?.contentsGroup === page.contentsGroup
              const Chevron = open ? ChevronUp : ChevronDown
              return (
                <li key={page.id}>
                  <div className="document-contents-section">
                    {renderEntry(section, inActiveSection)}
                    <button type="button" aria-label={`${page.title} 하위 목차`} aria-expanded={open}
                      aria-controls={groupId} onClick={() => setExpanded(open ? undefined : page.id)}>
                      <Chevron aria-hidden="true" size={16} />
                    </button>
                  </div>
                  <ol id={groupId} className="document-contents-children" hidden={!open}>
                    {children.map((child) => <li key={child.page.id}>{renderEntry(child)}</li>)}
                  </ol>
                </li>
              )
            })}
          </ol>
        </nav>
      )}
      {pages.length > 0 && (
        <p className="document-size" lang="en">
          A4 · {pages.length} {pages.length === 1 ? 'Page' : 'Pages'}
        </p>
      )}
    </aside>
  )
}
