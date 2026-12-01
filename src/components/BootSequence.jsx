import { useEffect, useRef, useState } from 'react'
import { Cpu, ShieldCheck, Terminal } from 'lucide-react'

const bootLines = [
  'SYSTEM / initializing portfolio interface',
  'NETWORK / establishing secure connection',
  'PROFILE / loading developer profile',
  'DATABASE / verifying project database',
  'ACCESS GRANTED / portfolio session ready',
]

export function BootSequence() {
  const [visible, setVisible] = useState(() => {
    try { return sessionStorage.getItem('kushiram-os-booted') !== '1' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches }
    catch { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches }
  })
  const [exiting, setExiting] = useState(false)
  const [progress, setProgress] = useState(0)
  const finished = useRef(false)
  const skipRef = useRef(null)

  function finish() {
    if (finished.current) return
    finished.current = true
    setProgress(100)
    try { sessionStorage.setItem('kushiram-os-booted', '1') } catch { /* Session storage can be disabled. */ }
    setExiting(true)
    window.setTimeout(() => {
      setVisible(false)
      requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }))
    }, 360)
  }

  useEffect(() => {
    if (!visible) return undefined
    skipRef.current?.focus()
    const duration = 2300
    const minimumDisplay = 1200
    const startedAt = performance.now()
    let frame = 0
    let readyTimer = 0
    const advance = (now) => {
      if (finished.current) return
      const next = Math.min(100, Math.round(((now - startedAt) / duration) * 100))
      setProgress((current) => current === next ? current : next)
      if (next < 100) frame = window.requestAnimationFrame(advance)
    }
    frame = window.requestAnimationFrame(advance)
    const maximumTimer = window.setTimeout(finish, duration + 100)
    const onSceneReady = () => {
      window.clearTimeout(maximumTimer)
      const remaining = Math.max(0, minimumDisplay - (performance.now() - startedAt))
      readyTimer = window.setTimeout(finish, remaining)
    }
    window.addEventListener('portfolio:scene-ready', onSceneReady, { once: true })
    if (window.__portfolioSceneReady) onSceneReady()
    return () => { window.clearTimeout(maximumTimer); window.clearTimeout(readyTimer); window.cancelAnimationFrame(frame); window.removeEventListener('portfolio:scene-ready', onSceneReady) }
  }, [visible])

  if (!visible) return null

  return (
    <div className={`boot-screen${exiting ? ' is-exiting' : ''}`} role="dialog" aria-modal="true" aria-labelledby="boot-title">
      <div className="boot-shell"><div className="boot-brand"><span className="boot-mark">KG</span><span>KUSHIRAM.DEV<small>SECURE PERSONAL SYSTEM</small></span></div><p className="boot-eyebrow"><span /> INITIALIZING PORTFOLIO WORKSTATION</p><h1 id="boot-title">SYSTEM<br /><span>BOOT</span></h1><div className="boot-console"><div className="boot-console-head"><Terminal size={14} /> BIOS / BOOT LOG <span>V2.0</span></div>{bootLines.map((line, index) => <p key={line} style={{ '--boot-line': index }}><span>{String(index + 1).padStart(2, '0')}</span><i>&gt;</i> <span className="boot-message" style={{ '--boot-chars': line.length }}>{line}</span><b>OK</b></p>)}</div><div className="boot-progress-label"><span><Cpu size={14} /> MODULE INITIALIZATION</span><b>{progress}%</b></div><div className="boot-progress"><i style={{ transform: `scaleX(${progress / 100})` }} /></div><div className="boot-online"><ShieldCheck size={17} /> SYSTEM ONLINE <span>PORTFOLIO NODE READY</span></div><button className="boot-skip" ref={skipRef} type="button" onClick={finish}>Skip intro <span>ENTER ↗</span></button></div>
    </div>
  )
}
