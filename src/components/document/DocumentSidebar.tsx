import { ArrowLeft, ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import type { DocumentPage } from './A4Page'

export function DocumentSidebar({ title, pages, active }: {
  title: string
  pages: readonly DocumentPage[]
  active: string
}) {
  const disclosure = useRef<HTMLDetailsElement>(null)

  return (
    <aside className="document-sidebar">
      <a className="back-link" href="/"><ArrowLeft aria-hidden="true" size={16} /> 메인으로 돌아가기</a>
      <h1 lang="en">{title}.</h1>
      <p className="document-byline" lang="en">Ahram Kim <span>· {new Date().getFullYear()}</span></p>
      {pages.length > 0 && (
        <>
          <details className="document-contents" ref={disclosure} open={matchMedia('(min-width: 1080px)').matches}>
            <summary lang="en">Contents <ChevronDown aria-hidden="true" size={16} /></summary>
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
          <p className="document-size">A4 · 210 × 297 mm</p>
        </>
      )}
    </aside>
  )
}
