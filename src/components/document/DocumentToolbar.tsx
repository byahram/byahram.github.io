import { Download, MoveHorizontal, Printer, ZoomIn, ZoomOut } from 'lucide-react'

export function DocumentToolbar({ scale, min, max, onZoom, onFit }: {
  scale: number
  min: number
  max: number
  onZoom: (direction: -1 | 1) => void
  onFit: () => void
}) {
  return (
    <div className="document-toolbar" role="group" aria-label="문서 도구">
      <button className="document-download" type="button" disabled aria-label="Download PDF"
        aria-describedby="document-download-note" title="PDF 준비 중">
        <Download aria-hidden="true" size={18} />
      </button>
      <span id="document-download-note" className="document-download-note">PDF 준비 중</span>
      <button type="button" aria-label="Print" title="인쇄" onClick={() => window.print()}>
        <Printer aria-hidden="true" size={18} />
      </button>
      <button type="button" aria-label="Zoom in" title="확대" disabled={scale >= max} onClick={() => onZoom(1)}>
        <ZoomIn aria-hidden="true" size={18} />
      </button>
      <button type="button" aria-label="Zoom out" title="축소" disabled={scale <= min} onClick={() => onZoom(-1)}>
        <ZoomOut aria-hidden="true" size={18} />
      </button>
      <button type="button" aria-label="Fit to width" title="너비 맞춤" onClick={onFit}>
        <MoveHorizontal aria-hidden="true" size={18} />
      </button>
      <output aria-label="확대율">{Math.round(scale * 100)}%</output>
    </div>
  )
}
