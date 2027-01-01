import { createRoot } from 'react-dom/client'
import { DocumentViewer } from '../components/document/DocumentViewer'
import { DocumentCover } from '../components/document/DocumentCover'
import type { DocumentPage } from '../components/document/A4Page'
import '../styles.css'

function cover(id: string, title: string, chapter?: '01.' | '02.' | '03.'): DocumentPage {
  return {
    id,
    title,
    variant: 'cover',
    content: (
      <DocumentCover
        headingId={`${id}-title`}
        title={title.replace(/ Projects$/, '\nProjects')}
        chapter={chapter}
      />
    ),
  }
}

const root = document.getElementById('root')!
const isPortfolio = root.dataset.document === 'Portfolio'
const title = isPortfolio ? 'Portfolio' : 'Resume'
const pages = isPortfolio
  ? [
      cover('portfolio-cover', 'Portfolio'),
      cover('resume-cover', 'Resume', '01.'),
      cover('career-projects', 'Career Projects', '02.'),
      cover('personal-projects', 'Personal Projects', '03.'),
      cover('thank-you', 'Thank You.'),
    ]
  : []

createRoot(root).render(<DocumentViewer title={title} pages={pages} />)
