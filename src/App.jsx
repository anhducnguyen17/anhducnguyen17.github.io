import { useEffect } from 'react'
import { FiHome } from 'react-icons/fi'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Publications from './components/Publications'
import DockNav from './components/DockNav'
import DotPattern from './components/dot-pattern'
import PillNav from './components/PillNav'
import WorkExperiencePage from './pages/WorkExperiencePage'
import PublicationsPage from './pages/PublicationsPage'
import useRoute, { isInternalRoute, navigate } from './hooks/useRoute'
import { workExperiences } from './data/workExperience'
import { publications } from './data/publications'
import './index.css'

const navItems = [
  { label: 'Home', href: '/', icon: FiHome },
  { label: 'Work Experience', href: '/work-experience' },
  { label: 'Publication', href: '/publications' },
]

function App() {
  const { page, id } = useRoute()
  const activeHref = page === 'home' ? '/' : `/${page}`

  // Internal links (<a href="/publications">…) navigate without a full page reload.
  useEffect(() => {
    function handleClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest?.('a[href]')
      if (!link || link.target === '_blank') return
      const href = link.getAttribute('href')
      if (!isInternalRoute(href)) return
      event.preventDefault()
      if (href === window.location.pathname) window.scrollTo({ top: 0, behavior: 'instant' })
      else navigate(href)
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  // Same titles as the pages pre-rendered by vite.config.js.
  useEffect(() => {
    const company = page === 'work-experience' && workExperiences.find(item => item.id === id)
    const paper = page === 'publications' && publications.find(item => item.id === id)
    const title = company ? `${company.name} | Work Experience`
      : paper ? paper.title
        : page === 'work-experience' ? 'Work Experience'
          : page === 'publications' ? 'Publications' : null
    document.title = title ? `${title} | Nguyen Anh Duc` : 'Nguyen Anh Duc | Portfolio'
  }, [page, id])
  return (
    <>
      <div className="dot-pattern-wrapper">
        <DotPattern
          width={24}
          height={24}
          cr={1.2}
          glow={false}
        />
      </div>
      <PillNav
        items={navItems}
        activeHref={activeHref}
      />
      <main className={`app${page !== 'home' ? ' app--detail' : ''}`}>
        {page === 'work-experience' ? <WorkExperiencePage companyId={id} />
          : page === 'publications' ? <PublicationsPage paperId={id} />
            : <>
              <Hero />
              <Experience />
              <Education />
              <Skills />
              <Projects />
              <Publications />
            </>}
      </main>
      <DockNav isHome={page === 'home'} />
    </>
  )
}

export default App
