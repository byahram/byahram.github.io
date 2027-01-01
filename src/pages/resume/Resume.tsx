import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { DocumentViewer } from '../../components/document/DocumentViewer'
import type { DocumentPage } from '../../components/document/A4Page'
import { ResumeExperiencePage, ResumeQualificationsPage } from './ResumeBody'
import { resumePageTitles } from './english'
import type { EnglishResumePosition, ResumeLanguage } from './english'
import './resume.css'

const positions = [
  ['software', 'Frontend · Backend · AI'],
  ['ai', 'AI · Data · Automation'],
] as const

export function Resume() {
  const languageGroup = useId()
  const [language, setLanguage] = useState<ResumeLanguage>('ko')
  const [position, setPosition] = useState<EnglishResumePosition>('software')
  const pages: DocumentPage[] = [ResumeExperiencePage, ResumeQualificationsPage].map((Body, index) => ({
    id: index === 0 ? 'experience' : 'qualifications',
    title: resumePageTitles[language][index],
    variant: 'resume',
    lang: language,
    position: language === 'en' ? position : undefined,
    content: <Body language={language} position={position} />,
  }))

  const pdfFile = language === 'ko' ? 'resume-ko.pdf' : `resume-en-${position}.pdf`

  return (
    <DocumentViewer title="Resume" pages={pages} pdfFile={pdfFile} showContents={false} sidebarOptions={
      <div className="resume-options">
        <fieldset>
          <legend className="document-sidebar-label" lang="en">Language</legend>
          <div className="resume-language">
            {([['ko', '한국어'], ['en', 'English']] as const).map(([id, label]) => (
              <label key={id} lang={id}>
                <input type="radio" name={languageGroup} value={id} checked={language === id}
                  onChange={() => setLanguage(id)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {language === 'en' && (
          <label className="resume-focus" lang="en">
            <span className="document-sidebar-label">Focus</span>
            <span className="resume-focus-field">
              <select value={position} onChange={(event) => setPosition(event.target.value === 'ai' ? 'ai' : 'software')}>
                {positions.map(([id, label]) => <option value={id} key={id}>{label}</option>)}
              </select>
              <ChevronDown aria-hidden="true" size={14} />
            </span>
          </label>
        )}
      </div>
    } />
  )
}
