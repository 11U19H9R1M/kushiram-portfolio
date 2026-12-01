import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Code2, Cpu, Hand, ScanLine, Sparkles, Terminal } from 'lucide-react'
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
  const [operatorAction, setOperatorAction] = useState('auto')

  const actionOptions = [
    { id: 'auto', label: 'AUTO', icon: Cpu, description: 'Scroll to greet the operator.' },
    { id: 'code', label: 'CODE', icon: Code2, description: 'The operator is focused on the keyboard.' },
    { id: 'wave', label: 'WAVE', icon: Hand, description: 'The operator turns to say hello.' },
    { id: 'stretch', label: 'STRETCH', icon: Sparkles, description: 'The operator takes a quick stretch break.' },
    { id: 'roam', label: 'ROAM', icon: ScanLine, description: 'The operator swivels and scans the room.' },
  ]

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
              <Workstation3D action={operatorAction} />
            </Suspense>
          </WorkstationErrorBoundary>
          <div className="operator-control-deck">
            <div className="operator-control-head"><span><i /> OPERATOR ACTIONS</span><small>INTERACTIVE / LOCAL</small></div>
            <div className="operator-action-buttons" role="group" aria-label="Choose a workstation character action">
              {actionOptions.map((option) => {
                const Icon = option.icon
                return <button key={option.id} type="button" className={operatorAction === option.id ? 'is-active' : ''} aria-pressed={operatorAction === option.id} aria-label={`${option.label}: ${option.description}`} onClick={() => setOperatorAction(option.id)}><Icon size={14} aria-hidden="true" /><span>{option.label}</span></button>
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
