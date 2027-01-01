import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type DocumentPage = {
  id: string
  title: string
  content: ReactNode
  variant?: 'cover'
}

export function A4Page({ page, number }: { page: DocumentPage; number: number }) {
  const isCover = page.variant === 'cover'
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
    <section id={page.id} className="document-sheet" tabIndex={-1} aria-labelledby={`${page.id}-title`} data-overflow={overflow}>
      <article className="a4-page" data-variant={page.variant}>
        <div className="a4-bounds" ref={bounds}>
          <div className="a4-content" ref={content}>
            {!isCover && <h2 id={`${page.id}-title`}>{page.title}</h2>}
            {page.content}
          </div>
        </div>
        {!isCover && <div className="a4-number" aria-label={`${number}페이지`}>{String(number).padStart(2, '0')}</div>}
      </article>
      {overflow && <p className="a4-warning" role="status">{number}페이지 콘텐츠가 A4 경계를 넘습니다.</p>}
    </section>
  )
}
