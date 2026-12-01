import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DraggableWindow } from '../components/DraggableWindow.jsx'
import { Hero } from '../sections/Hero.jsx'
import { Projects } from '../sections/Projects.jsx'
import { DashboardDock } from '../sections/DashboardDock.jsx'

const terminalLines = [
  'initializing developer environment...',
  'loading technical skills...',
  'connecting to innovation...',
  'system status: ONLINE',
  'welcome to kushiram\'s portfolio.',
]

export function HomePage() {
  return (
    <>
      <Hero />
      <section className="terminal-panel-section page-shell" aria-label="Terminal initialization sequence" data-scroll-signal data-signal-name="profile terminal">
        <DraggableWindow title="boot-sequence.log"><div className="terminal-output">{terminalLines.map((line, index) => <p key={line} style={{ '--line-index': index }}><span>{String(index + 1).padStart(2, '0')}</span><i>$</i> {line}{index === terminalLines.length - 1 && <b className="terminal-caret" />}</p>)}</div></DraggableWindow>
        <aside className="terminal-note"><span className="eyebrow-code">// PROFILE / 01</span><p>Backend foundations.<br /><em>Human-centered</em> outcomes.</p><Link to="/about">Read my profile <ArrowUpRight size={15} aria-hidden="true" /></Link></aside>
      </section>
      <DashboardDock />
      <Projects preview />
      <section className="home-cta page-shell" data-scroll-signal data-signal-name="contact gateway"><div><p className="eyebrow-code">// END OF PREVIEW</p><h2>READY TO BUILD<br /><span>WHAT’S NEXT?</span></h2></div><Link className="button button-primary" to="/contact">Open a connection <ArrowUpRight size={17} aria-hidden="true" /></Link></section>
    </>
  )
}
