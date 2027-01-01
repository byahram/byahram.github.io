import { ArrowUpRight, FileText, FolderOpen } from 'lucide-react'
import { createRoot } from 'react-dom/client'
import documentPublication from '../../document-publication.json'
import '../styles.css'

const year = new Date().getFullYear()
const documents = [
  { route: 'resume', label: 'Resume', icon: FileText, className: 'document-link document-link-primary' },
  { route: 'portfolio', label: 'Portfolio', icon: FolderOpen, className: 'document-link' },
] as const

createRoot(document.getElementById('root')!).render(
  <div className="archive">
    <main className="archive-main" aria-labelledby="archive-name">
      <div className="archive-content" lang="en">
        <h1 id="archive-name">Ahram Kim.</h1>
        <p className="archive-year">{year}</p>

        <nav className="archive-actions" aria-label="Documents">
          {documents.map(({ route, label, icon: Icon, className }) => {
            const contents = <>
              <Icon aria-hidden="true" size={18} />
              {label}
              <ArrowUpRight className="document-link-arrow" aria-hidden="true" size={14} />
            </>

            return import.meta.env.DEV || documentPublication[route]
              ? <a key={route} className={className} href={`/${route}/`}>{contents}</a>
              : <button key={route} className={className} type="button" disabled>{contents}</button>
          })}
        </nav>

        <a className="archive-github" href="https://github.com/byahram" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.8-1.33-3.8-1.33-.5-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.23.72-1.51-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.63 0c2.14-1.46 3.08-1.16 3.08-1.16.62 1.55.23 2.7.12 2.98.72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.64.78.53A11.25 11.25 0 0 0 12 .75Z"/>
          </svg>
        </a>
      </div>
    </main>
    <footer className="archive-copyright" lang="en">© {year} Ahram Kim.</footer>
  </div>,
)
