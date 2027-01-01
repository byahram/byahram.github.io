import type { ReactNode } from 'react'
import { DocumentViewer } from '../../components/document/DocumentViewer'
import { DocumentCover } from '../../components/document/DocumentCover'
import type { DocumentPage } from '../../components/document/A4Page'
import { AboutMe } from './content/AboutMe'
import { CoreCompetencies } from './content/CoreCompetencies'
import { WorkExperience } from './content/WorkExperience'
import { EducationActivities } from './content/EducationActivities'
import { CtkclipPage } from './content/CtkclipPage'
import { ProjectPage } from './content/ProjectPage'
import { CompetitionsPage } from './content/CompetitionsPage'
import { portfolioDefinitions } from './data/pages'
import { personalProjects } from './data/personal-projects'
import { ctkclip } from './data/ctkclip'
import './portfolio.css'

const chapters = {
  resume: { number: '01.', title: 'Resume' },
  career: { number: '02.', title: 'Career Projects' },
  personal: { number: '03.', title: 'Personal Projects' },
} as const

const bodyPages = {
  'about-me': { body: <AboutMe /> },
  'core-competencies': { body: <CoreCompetencies /> },
  'work-experience': { body: <WorkExperience /> },
  'education-activities': { body: <EducationActivities /> },
  'ctkclip-overview': { body: <CtkclipPage view="overview" />, title: ctkclip.title, subtitle: 'Overview & Implementation' },
  'ctkclip-results': { body: <CtkclipPage view="results" />, title: ctkclip.title, subtitle: 'Problem Solving & Results' },
  janggun: { body: <ProjectPage project={personalProjects.janggun} />, ...projectHeading(personalProjects.janggun) },
  mindlog: { body: <ProjectPage project={personalProjects.mindlog} />, ...projectHeading(personalProjects.mindlog) },
  gec: { body: <ProjectPage project={personalProjects.gec} />, ...projectHeading(personalProjects.gec) },
  builderthon: { body: <ProjectPage project={personalProjects.builderthon} />, ...projectHeading(personalProjects.builderthon) },
  'ai-data-competitions': { body: <CompetitionsPage /> },
} satisfies Record<string, { body: ReactNode; title?: string; subtitle?: string }>

function projectHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return { title, subtitle }
}

const pages: DocumentPage[] = portfolioDefinitions.map((definition) => {
  const { id, title, section, type } = definition
  const chapter = section in chapters ? chapters[section as keyof typeof chapters] : undefined
  const headingId = `${id}-title`
  const group = chapter?.title

  if (type !== 'content') {
    return {
      id,
      title,
      contentsGroup: group,
      variant: 'cover',
      content: <DocumentCover headingId={headingId}
        title={type === 'closing' ? 'Thank You.' : title.replace(/ Projects$/, '\nProjects')}
        chapter={chapter?.number} />,
    }
  }

  const page: { body: ReactNode; title?: string; subtitle?: string } | undefined =
    bodyPages[id as keyof typeof bodyPages]

  return {
    id,
    title,
    contentsGroup: group,
    tocLabel: 'tocLabel' in definition ? definition.tocLabel : undefined,
    tocPageId: 'tocPageId' in definition ? definition.tocPageId : undefined,
    variant: 'portfolio',
    lang: 'ko',
    content: <>
      <header className="page-header">
        <div className="page-header-meta">
          <p className="chapter-label">{chapter?.number.slice(0, -1)} / {group?.toUpperCase()}</p>
        </div>
        <h2 id={headingId}>{page?.title ?? title}</h2>
        {page?.subtitle && <p className="metadata">{page.subtitle}</p>}
      </header>
      {page?.body ?? <p className="metadata">Project details are pending publication approval.</p>}
    </>,
  }
})

export function Portfolio() {
  return <DocumentViewer title="Portfolio" pages={pages} pdfFile="portfolio.pdf" />
}
