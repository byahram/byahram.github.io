import { createRoot } from 'react-dom/client'
import { Portfolio } from './portfolio/Portfolio'
import { Resume } from './resume/Resume'
import '../styles.css'

const root = document.getElementById('root')!

createRoot(root).render(root.dataset.document === 'Portfolio' ? <Portfolio /> : <Resume />)
