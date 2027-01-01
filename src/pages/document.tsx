import { createRoot } from 'react-dom/client'
import { DocumentViewer } from '../components/document/DocumentViewer'
import type { DocumentPage } from '../components/document/A4Page'
import '../styles.css'

const root = document.getElementById('root')!
const isPortfolio = root.dataset.document === 'Portfolio'
const title = isPortfolio ? 'Portfolio' : 'Resume'
const sectionTitles = isPortfolio
  ? ['문서 개요', '이미지 및 캡션', '페이지 경계']
  : ['문서 개요', '제목 및 본문', '페이지 경계']

const pages: DocumentPage[] = sectionTitles.map((heading, index) => ({
  id: `page-${index + 1}`,
  title: heading,
  content: (
    <>
      <p className="sample-label">{title} · 테스트 페이지</p>
      <p>이 페이지는 A4 레이아웃과 한글·영문 글꼴을 확인하기 위한 임시 문서입니다.</p>
      <p lang="en">Sample text for checking type, spacing and page boundaries.</p>
      {isPortfolio && index === 1 && (
        <figure className="sample-figure">
          <div>이미지 배치 예시</div>
          <figcaption>이미지 영역과 캡션의 간격을 확인합니다.</figcaption>
        </figure>
      )}
      {index === 2 && <p className="sample-boundary">본문 하단 경계 확인</p>}
    </>
  ),
}))

createRoot(root).render(<DocumentViewer title={title} pages={pages} />)
