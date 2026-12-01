import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { BootSequence } from './components/BootSequence.jsx'
import { CommandPalette } from './components/CommandPalette.jsx'
import { ContextMenu } from './components/ContextMenu.jsx'
import { Footer } from './components/Footer.jsx'
import { Navbar } from './components/Navbar.jsx'
import { SystemToast } from './components/SystemToast.jsx'
import { AboutPage } from './pages/AboutPage.jsx'
import { AchievementsPage } from './pages/AchievementsPage.jsx'
import { ActivityPage } from './pages/ActivityPage.jsx'
import { ContactPage } from './pages/ContactPage.jsx'
import { ExperiencePage } from './pages/ExperiencePage.jsx'
import { GitHubPage } from './pages/GitHubPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { LinkedInPage } from './pages/LinkedInPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { ProjectsPage } from './pages/ProjectsPage.jsx'
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx'
import { ResumePage } from './pages/ResumePage.jsx'
import { ServicesPage } from './pages/ServicesPage.jsx'
import { SkillsPage } from './pages/SkillsPage.jsx'
import { profile, projects } from './data/portfolio.js'
import { BackToTop } from './components/BackToTop.jsx'
import { ScrollSystemSignals } from './components/ScrollSystemSignals.jsx'

const pageMeta = {
  '/': ['Kushiram Gadde — Software Developer', 'Kushiram Gadde builds scalable backend systems, full-stack applications, and intelligent software.'],
  '/about': ['About — Kushiram Gadde', 'Meet Kushiram Gadde, a software developer focused on backend systems, full-stack applications, and intelligent software.'],
  '/skills': ['Skills — Kushiram Gadde', 'Explore the development technologies and tools in Kushiram Gadde’s portfolio.'],
  '/projects': ['Projects — Kushiram Gadde', 'Selected software projects by Kushiram Gadde across hiring, healthcare, PDF tools, computer vision, and more.'],
  '/services': ['Services — Kushiram Gadde', 'Full-stack web development, backend API, and AI prototype services with a transparent hourly rate and project quote approach.'],
  '/experience': ['Experience — Kushiram Gadde', 'Education and backend development internship experience for Kushiram Gadde.'],
  '/achievements': ['Achievements — Kushiram Gadde', 'Verified certifications and milestones from Kushiram Gadde’s resume.'],
  '/activity': ['Activity — Kushiram Gadde', 'Portfolio activity snapshot. Live GitHub and LeetCode metrics are shown only when connected.'],
  '/resume': ['Resume — Kushiram Gadde', 'Preview and download Kushiram Gadde’s resume PDF.'],
  '/contact': ['Contact — Kushiram Gadde', 'Get in touch with Kushiram Gadde about software projects and opportunities.'],
  '/github': ['GitHub — Kushiram Gadde', 'Browse a live snapshot of Kushiram Gadde’s public GitHub profile and repositories.'],
  '/linkedin': ['LinkedIn — Kushiram Gadde', 'Professional profile snapshot and direct LinkedIn connection for Kushiram Gadde.'],
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (pathname.startsWith('/projects') || pathname === '/achievements') {
      try { sessionStorage.setItem('kushiram-return-action', 'celebrate') } catch { /* Session storage can be disabled. */ }
    } else if (pathname === '/resume') {
      try { sessionStorage.setItem('kushiram-return-action', 'read') } catch { /* Session storage can be disabled. */ }
    } else if (pathname === '/contact') {
      try { sessionStorage.setItem('kushiram-return-action', 'wave') } catch { /* Session storage can be disabled. */ }
    }
    const projectSlug = pathname.startsWith('/projects/') ? pathname.split('/')[2] : ''
    const project = projects.find((item) => item.slug === projectSlug)
    const [title, description] = project
      ? [`${project.name} Case Study — Kushiram Gadde`, `${project.description} Project details and technologies.`]
      : pageMeta[pathname] ?? ['Access denied — Kushiram Gadde', 'The requested portfolio route is not available.']
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    if (hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView())
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function RouteContent() {
  const location = useLocation()
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [contextPosition, setContextPosition] = useState(null)
  const [secretMode, setSecretMode] = useState(false)
  const toastTimer = useRef(null)
  const secretTimer = useRef(null)
  const closeTerminal = useCallback(() => setTerminalOpen(false), [])
  const dismissContext = useCallback(() => setContextPosition(null), [])
  const dismissToast = useCallback(() => setToast(''), [])
  const notify = useCallback((message) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2800)
  }, [])
  const unlockSecret = useCallback((message) => {
    setSecretMode(true)
    notify(message)
    window.clearTimeout(secretTimer.current)
    secretTimer.current = window.setTimeout(() => setSecretMode(false), 1000)
  }, [notify])

  useEffect(() => {
    const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    let progress = 0
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setTerminalOpen((open) => !open)
      }
      if (event.key === 'Escape') { setTerminalOpen(false); setContextPosition(null) }
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA'].includes(target.tagName))) return
      const pressed = event.key.length === 1 ? event.key.toLowerCase() : event.key
      progress = pressed === sequence[progress] ? progress + 1 : (pressed === sequence[0] ? 1 : 0)
      if (progress === sequence.length) { progress = 0; unlockSecret('DISCOVERY UNLOCKED / SECRET SEQUENCE') }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [unlockSecret])

  useEffect(() => () => { window.clearTimeout(toastTimer.current); window.clearTimeout(secretTimer.current) }, [])

  const onContextMenu = (event) => {
    const target = event.target
    if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA'].includes(target.tagName) || target.closest('.terminal-overlay'))) return
    event.preventDefault()
    setContextPosition({ x: Math.min(event.clientX, window.innerWidth - 255), y: Math.min(event.clientY, window.innerHeight - 210) })
  }

  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text)
      notify(successMessage)
    } catch {
      notify('Clipboard access is unavailable in this browser.')
    }
  }

  return (
    <div className={`app-root${secretMode ? ' is-secret-reveal' : ''}`} onContextMenu={onContextMenu}>
      <RouteEffects />
      <BootSequence />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />
      <main id="main-content" tabIndex="-1">
        <div className="route-stage" key={location.pathname}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/github" element={<GitHubPage />} />
            <Route path="/linkedin" element={<LinkedInPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
      <Footer onOpenTerminal={() => setTerminalOpen(true)} onShare={() => copyText(window.location.href, 'Portfolio link copied to clipboard.')} />
      <CommandPalette open={terminalOpen} onClose={closeTerminal} onSecret={() => unlockSecret('DEVELOPER PROFILE UNLOCKED / LOCAL CONSOLE')} />
      <BackToTop />
      {contextPosition && <ContextMenu position={contextPosition} onClose={dismissContext} onOpenTerminal={() => setTerminalOpen(true)} onCopyEmail={() => copyText(profile.email, 'Email address copied to clipboard.')} onCopyLink={() => copyText(window.location.href, 'Portfolio link copied to clipboard.')} />}
      <SystemToast message={toast} onDismiss={dismissToast} />
      <ScrollSystemSignals />
    </div>
  )
}

export default function App() {
  return <BrowserRouter><RouteContent /></BrowserRouter>
}
