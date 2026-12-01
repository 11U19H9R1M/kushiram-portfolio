import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Bot, Braces, Brain, Check, Code2, Coffee, Cpu, Hand, MessageCircle, Monitor, PartyPopper, ScanLine, Server, Sparkles, Terminal, X } from 'lucide-react'
import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile, projects } from '../data/portfolio.js'

const Workstation3D = lazy(() => import('../components/Workstation3D.jsx'))
const identityRows = [
  { label: 'name:', value: JSON.stringify(profile.name) },
  { label: 'role:', value: JSON.stringify(profile.title) },
  { label: 'stack:', value: '["Java", "Spring Boot", "React", "AI"]' },
  { label: 'interest:', value: JSON.stringify('AI Engineering') },
]

class WorkstationErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() { return { failed: true } }

  render() {
    if (this.state.failed) {
      return <div className="workstation-3d-fallback" role="img" aria-label="Static workstation fallback. The three-dimensional scene could not be loaded."><div className="fallback-screen"><small>KUSHIRAM.DEV / WORKSTATION</small><b>{'{ Java  ·  Spring Boot  ·  React }'}</b><i>$ ./mvnw spring-boot:run <span>_</span></i></div><div className="fallback-desk" /><div className="fallback-avatar"><span /></div><p>3D MODULE ERROR / STATIC MODE</p></div>
    }
    return this.props.children
  }
}

function IdentityTerminal() {
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visibleRows, setVisibleRows] = useState(() => reducedMotion ? identityRows.length : 1)
  const [characterCount, setCharacterCount] = useState(() => reducedMotion ? identityRows.at(-1).value.length : 0)

  useEffect(() => {
    if (reducedMotion) return undefined
    let rowIndex = 0
    let characterIndex = 0
    let timer
    const typeNext = () => {
      if (characterIndex < identityRows[rowIndex].value.length) {
        characterIndex += 1
        setCharacterCount(characterIndex)
        timer = window.setTimeout(typeNext, 15)
      } else if (rowIndex < identityRows.length - 1) {
        rowIndex += 1
        characterIndex = 0
        setVisibleRows(rowIndex + 1)
        setCharacterCount(0)
        timer = window.setTimeout(typeNext, 100)
      }
    }
    timer = window.setTimeout(typeNext, 300)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  return (
    <div className="identity-terminal" role="group" aria-label="Developer terminal profile">
      <span className="sr-only">{identityRows.map((row) => `${row.label} ${row.value}`).join('. ')}</span>
      <div aria-hidden="true">
        <div className="terminal-title"><span><i /><i /><i /></span><b>whoami.exe</b><span>secure shell</span></div>
        {identityRows.slice(0, visibleRows).map((row, index) => {
          const value = index < visibleRows - 1 ? row.value : row.value.slice(0, characterCount)
          return <p key={row.label}><span>{String(index + 1).padStart(2, '0')}</span> {row.label} <b>{value}{index === visibleRows - 1 && <i className="terminal-typing-cursor" />}</b></p>
        })}
      </div>
    </div>
  )
}

export function Hero() {
  const heroRef = useRef(null)
  const [returnAction] = useState(() => {
    try {
      const nextAction = sessionStorage.getItem('kushiram-return-action')
      return ['celebrate', 'read', 'wave'].includes(nextAction) ? nextAction : 'auto'
    } catch { return 'auto' }
  })
  const [operatorAction, setOperatorAction] = useState(returnAction)
  const [hoverAction, setHoverAction] = useState('')
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantAnswer, setAssistantAnswer] = useState('Pick a prompt to explore the portfolio. Answers are based on the information published here.')
  const manualActionRef = useRef(false)

  const actionOptions = [
    { id: 'auto', label: 'AUTO', icon: Cpu, description: 'The operator turns to greet you as you begin scrolling.' },
    { id: 'code', label: 'CODE', icon: Code2, description: 'The operator types with a faster, focused rhythm.' },
    { id: 'wave', label: 'WAVE', icon: Hand, description: 'The operator turns toward you and waves.' },
    { id: 'think', label: 'THINK', icon: Brain, description: 'The operator pauses with a hand at the chin.' },
    { id: 'celebrate', label: 'CELEBRATE', icon: PartyPopper, description: 'The operator raises both hands in a small celebration.' },
    { id: 'read', label: 'READ', icon: BookOpen, description: 'The operator studies a small on-screen document.' },
    { id: 'stretch', label: 'STRETCH', icon: Sparkles, description: 'The operator stretches both arms overhead.' },
    { id: 'roam', label: 'ROAM', icon: ScanLine, description: 'The operator swivels and scans the room.' },
    { id: 'rest', label: 'REST', icon: Coffee, description: 'The operator takes a short seated break.' },
  ]

  const assistantPrompts = [
    { label: 'What does Kushiram build?', answer: `${profile.name} focuses on backend systems, full-stack web applications, and intelligent software. The project pages show the work currently featured in this portfolio.` },
    { label: 'Which tools are in the stack?', answer: 'The listed stack includes Java, Spring Boot, React, JavaScript, SQL databases, Git, and AI / computer-vision tools. Open the Skills page for the full grouped list.' },
    { label: 'How can we work together?', answer: 'Services include full-stack apps, backend APIs, and AI-focused prototypes. The listed freelance rate is $20/hour; project quotes are scoped separately.' },
  ]

  useEffect(() => {
    if (!assistantOpen) return undefined
    const onKeyDown = (event) => { if (event.key === 'Escape') setAssistantOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [assistantOpen])

  useEffect(() => {
    if (returnAction !== 'auto') {
      try { sessionStorage.removeItem('kushiram-return-action') } catch { /* Session storage can be disabled. */ }
    }
    if (returnAction === 'auto') return undefined
    const timer = window.setTimeout(() => {
      if (!manualActionRef.current) setOperatorAction('auto')
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [returnAction])

  function trackPointer(event) {
    if (event.pointerType !== 'mouse') return
    const root = heroRef.current
    if (!root) return
    const bounds = root.getBoundingClientRect()
    root.style.setProperty('--mouse-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`)
    root.style.setProperty('--mouse-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`)
    const button = event.target.closest('.hero-ctas .button')
    if (!button) {
      root.querySelectorAll('.hero-ctas .button').forEach((item) => { item.style.translate = '' })
      return
    }
    const buttonBounds = button.getBoundingClientRect()
    const x = (event.clientX - buttonBounds.left - buttonBounds.width / 2) * .08
    const y = (event.clientY - buttonBounds.top - buttonBounds.height / 2) * .08
    button.style.translate = `${x}px ${y}px`
  }

  function resetPointer() {
    const root = heroRef.current
    root?.querySelectorAll('.hero-ctas .button').forEach((button) => { button.style.translate = '' })
    root?.style.setProperty('--mouse-x', '68%')
    root?.style.setProperty('--mouse-y', '48%')
  }

  return (
    <section className="hero-section" ref={heroRef} onPointerMove={trackPointer} onPointerLeave={resetPointer} aria-labelledby="hero-heading" data-scroll-signal data-signal-name="home system">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <p className="system-init"><span className="pulse-dot" /> SYSTEM INITIALIZED <i>//</i> PORTFOLIO V2.0</p>
          <IdentityTerminal />
          <p className="hero-greeting">HELLO, I’M <span>{profile.name.toUpperCase()}</span></p>
          <h1 id="hero-heading"><span>BUILDING</span><span className="hero-accent">DIGITAL</span><span>EXPERIENCES<span className="cursor-block">_</span></span></h1>
          <p className="hero-summary">Software Developer crafting scalable backend systems, intelligent applications, and meaningful digital experiences.</p>
          <div className="hero-ctas"><Link className="button button-primary" to="/projects"><Code2 size={17} aria-hidden="true" /> Explore My Work <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button-outline" to="/contact"><Terminal size={17} aria-hidden="true" /> Let’s Connect <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
          <a className="resume-link" href={profile.resumeUrl} download><ArrowDown size={13} aria-hidden="true" /> ACCESS RESUME <span>PDF / DOWNLOAD</span></a>
          <div className="hero-capabilities"><span><Braces aria-hidden="true" /> Full-Stack Dev</span><span><Cpu aria-hidden="true" /> AI Engineering</span><span><Check aria-hidden="true" /> Problem Solving</span></div>
        </div>
        <div className="workstation-wrap">
          <div className="workstation-grid" aria-hidden="true" />
          <WorkstationErrorBoundary>
            <Suspense fallback={<div className="workstation-fallback-loader"><span className="pulse-dot" /> RENDERING 3D WORKSTATION…</div>}>
            <Workstation3D action={hoverAction || operatorAction} />
            </Suspense>
          </WorkstationErrorBoundary>
          <div className="workstation-hotspots" aria-label="Interactive workstation shortcuts">
            <Link className="workstation-hotspot hotspot-monitor" to="/projects" onPointerEnter={() => setHoverAction('celebrate')} onPointerLeave={() => setHoverAction('')} onFocus={() => setHoverAction('celebrate')} onBlur={() => setHoverAction('')}><Monitor size={13} aria-hidden="true" /><span>MONITOR / PROJECTS</span></Link>
            <Link className="workstation-hotspot hotspot-stack" to="/skills" onPointerEnter={() => setHoverAction('think')} onPointerLeave={() => setHoverAction('')} onFocus={() => setHoverAction('think')} onBlur={() => setHoverAction('')}><Server size={13} aria-hidden="true" /><span>STACK / SKILLS</span></Link>
            <button className="workstation-hotspot hotspot-operator" type="button" onPointerEnter={() => setHoverAction('wave')} onPointerLeave={() => setHoverAction('')} onFocus={() => setHoverAction('wave')} onBlur={() => setHoverAction('')} onClick={() => setAssistantOpen((open) => !open)} aria-expanded={assistantOpen} aria-controls="operator-assistant"><MessageCircle size={13} aria-hidden="true" /><span>ASK OPERATOR</span></button>
          </div>
          {assistantOpen && <aside className="workstation-assistant" id="operator-assistant" role="dialog" aria-modal="false" aria-labelledby="operator-assistant-title"><header><span><Bot size={15} aria-hidden="true" /> LOCAL PORTFOLIO ASSISTANT</span><button type="button" onClick={() => setAssistantOpen(false)} aria-label="Close portfolio assistant"><X size={16} /></button></header><h2 id="operator-assistant-title">What would you like to know?</h2><p className="workstation-assistant-answer" aria-live="polite">{assistantAnswer}</p><div className="workstation-assistant-prompts">{assistantPrompts.map((prompt) => <button type="button" key={prompt.label} onClick={() => setAssistantAnswer(prompt.answer)}>{prompt.label}<ArrowUpRight size={12} aria-hidden="true" /></button>)}</div><Link to="/contact">Continue to contact <ArrowUpRight size={13} aria-hidden="true" /></Link></aside>}
          <div className="operator-control-deck">
            <div className="operator-control-head"><span><i /> OPERATOR ACTIONS</span><small>INTERACTIVE / LOCAL</small></div>
            <div className="operator-action-buttons" role="group" aria-label="Choose a workstation character action">
              {actionOptions.map((option) => {
                const Icon = option.icon
                return <button key={option.id} type="button" className={operatorAction === option.id ? 'is-active' : ''} aria-pressed={operatorAction === option.id} aria-label={`${option.label}: ${option.description}`} onClick={() => { manualActionRef.current = true; setOperatorAction(option.id) }}><Icon size={14} aria-hidden="true" /><span>{option.label}</span></button>
              })}
            </div>
            <p className="operator-action-status" aria-live="polite">{actionOptions.find((option) => option.id === operatorAction)?.description}</p>
          </div>
          <div className="status-hud"><p>// LIVE SYSTEM</p><span><i /> Portfolio <b>Online</b></span><span><i /> Projects <b>{String(projects.length).padStart(2, '0')}</b></span><span><i /> Focus <b>Building</b></span></div>
          <div className="coordinate">SYSTEM / PORTFOLIO<br />SECURE SHELL</div><div className="workstation-caption">FIG 01 / LIVE 3D WORKSTATION <span>NO. 001</span></div>
        </div>
      </div>
      <div className="hero-bottom page-shell"><span className="hero-command"><i>&gt;</i> kushiram@portfolio:~$ <b /></span><span className="hero-tech-list">[ Java ]　[ Spring Boot ]　[ React ]　[ AI / ML ]</span><Link to="/about">SCROLL TO EXPLORE <ArrowDown size={14} aria-hidden="true" /></Link></div>
    </section>
  )
}
