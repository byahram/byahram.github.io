import './cover.css'

type CoverProps = {
  headingId: string
  title: string
  chapter?: '01.' | '02.' | '03.'
}

export function DocumentCover({ headingId, title, chapter }: CoverProps) {
  return (
    <div className="document-cover" data-cover-kind={chapter ? 'chapter' : 'main'} lang="en">
      <div className="cover-lead">
        {chapter ? <p className="cover-chapter-number">{chapter}</p> : <p className="cover-year">2026</p>}
      </div>
      <h2 id={headingId} className="cover-title">{title}</h2>
      {!chapter && (
        <div className="cover-details">
          <p className="cover-name">Ahram Kim</p>
          <div className="cover-role">
            <p>Frontend-Based Full-Stack Developer</p>
            <p className="cover-focus">Frontend · Backend · AI Integration</p>
          </div>
        </div>
      )}
    </div>
  )
}
