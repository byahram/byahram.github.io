import type { ReactNode } from 'react'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import type { DocumentPage } from './A4Page'

export function DocumentSidebar({ title, pages, active, options, showContents }: {
  title: string
  pages: readonly DocumentPage[]
  active: string
  options?: ReactNode
  showContents: boolean
}) {
  const disclosure = useRef<HTMLDetailsElement>(null)

  return (
    <aside className="document-sidebar">
      <a className="back-link" href="/" lang="en"><ArrowLeft aria-hidden="true" size={16} /> Back to home</a>
      <h1 lang="en">{title}.</h1>
      <p className="document-byline" lang="en">Ahram Kim <span>· {new Date().getFullYear()}</span></p>
      {options}
      {showContents && pages.length > 0 && (
        <details className="document-contents" ref={disclosure} open={matchMedia('(min-width: 1080px)').matches}>
          <summary className="document-sidebar-label" lang="en">Contents <ChevronDown aria-hidden="true" size={16} /></summary>
          <nav aria-label="문서 목차">
            <ol>
              {pages.map((page, index) => (
                <li key={page.id}>
                  <a href={`#${page.id}`} aria-current={active === page.id ? 'location' : undefined}
                    onClick={() => {
                      if (matchMedia('(max-width: 1079px)').matches) {
                        disclosure.current!.open = false
                        document.getElementById(page.id)?.focus({ preventScroll: true })
                      }
                    }}>
                    <span>{page.title}</span><span>{String(index + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>
      )}
      {pages.length > 0 && (
        <p className="document-size" lang="en">
          {showContents ? 'A4 · 210 × 297 mm' : `A4 · ${pages.length} ${pages.length === 1 ? 'Page' : 'Pages'}`}
        </p>
      )}
    </aside>
  )
}
