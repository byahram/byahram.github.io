import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type DocumentPage = {
  id: string
  title: string
  content: ReactNode
  contentsGroup?: string
  tocLabel?: string
  tocPageId?: string
  variant?: 'cover' | 'resume' | 'portfolio'
  lang?: 'ko' | 'en'
  position?: 'software' | 'ai'
}

export function A4Page({ page, number }: { page: DocumentPage; number: number }) {
  const isCover = page.variant === 'cover'
  const isResume = page.variant === 'resume'
  const bounds = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState(false)

  useEffect(() => {
    const frame = bounds.current!
    const inner = content.current!
    function measure() {
      setOverflow(frame.scrollHeight - frame.clientHeight > 1 || frame.scrollWidth - frame.clientWidth > 1)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    observer.observe(inner)
    measure()
    return () => observer.disconnect()
  }, [])

  return (
    <section id={page.id} className="document-sheet" tabIndex={-1} aria-labelledby={isResume ? undefined : `${page.id}-title`} aria-label={isResume ? page.title : undefined} data-overflow={overflow}>
      <article className={isResume ? "a4-page resume-page" : "a4-page"} data-variant={page.variant}
        data-page-number={number} data-position={page.position} lang={page.lang}>
        <div className="a4-bounds" ref={bounds}>
          <div className="a4-content" ref={content}>
            {!page.variant && <h2 id={`${page.id}-title`}>{page.title}</h2>}
            {page.content}
          </div>
        </div>
        {!isCover && <div className="a4-number" aria-label={page.lang === 'en' ? `Page ${number}` : `${number}페이지`}>{isResume ? number : String(number).padStart(2, '0')}</div>}
      </article>
      {overflow && <p className="a4-warning" role="status">{number}페이지 콘텐츠가 A4 경계를 넘습니다.</p>}
    </section>
  )
}
