import { useCallback, useEffect, useRef, useState } from 'react'
import { ShieldAlert, ShieldCheck } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const signalCopy = [
  ['SIGNATURE MATCHED', 'A new portfolio sector is responding.'],
  ['TRACE ROUTED', 'You found another live module.'],
  ['ACCESS GRANTED', 'The next system layer is now online.'],
  ['PACKET DECODED', 'You are clear to continue exploring.'],
]

function readableArea(target) {
  const supplied = target.dataset.signalName
  if (supplied) return supplied
  const heading = target.querySelector('h1, h2, h3')?.textContent?.replace(/\s+/g, ' ').trim()
  if (heading) return heading.replace(/[.]+$/, '').slice(0, 42)
  const className = typeof target.className === 'string' ? target.className.split(' ')[0] : ''
  return className.replace(/[-_]/g, ' ') || 'PORTFOLIO MODULE'
}

export function ScrollSystemSignals() {
  const { pathname } = useLocation()
  const [signal, setSignal] = useState(null)
  const [glitching, setGlitching] = useState(false)
  const lastPath = useRef('')
  const lastSignalAt = useRef(0)
  const messageIndex = useRef(0)
  const signalTimer = useRef(null)
  const glitchTimer = useRef(null)

  const triggerSignal = useCallback((title, detail, force = false) => {
    const now = performance.now()
    if (!force && now - lastSignalAt.current < 950) return
    lastSignalAt.current = now
    setSignal({ title, detail, time: new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()) })
    setGlitching(true)
    document.querySelector('.app-root')?.classList.add('is-glitching')
    window.clearTimeout(signalTimer.current)
    window.clearTimeout(glitchTimer.current)
    signalTimer.current = window.setTimeout(() => setSignal(null), 2550)
    glitchTimer.current = window.setTimeout(() => {
      setGlitching(false)
      document.querySelector('.app-root')?.classList.remove('is-glitching')
    }, 2000)
  }, [])

  useEffect(() => {
    if (lastPath.current && lastPath.current !== pathname) {
      const destination = pathname === '/' ? 'HOME' : pathname.replace(/^\//, '').replaceAll('/', ' / ').toUpperCase()
      triggerSignal('ROUTE HANDSHAKE', `ACCESS GRANTED / ${destination}`, true)
    }
    lastPath.current = pathname

    const routeStage = document.querySelector('.route-stage')
    if (!routeStage || typeof IntersectionObserver === 'undefined') return undefined
    const targets = [...routeStage.querySelectorAll('[data-scroll-signal]')]
    const activeAtLoad = new Set(targets.filter((target) => {
      const bounds = target.getBoundingClientRect()
      const bandTop = window.innerHeight * .24
      const bandBottom = window.innerHeight * .74
      return bounds.top < bandBottom && bounds.bottom > bandTop
    }))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        if (activeAtLoad.has(entry.target)) {
          activeAtLoad.delete(entry.target)
          return
        }
        const area = readableArea(entry.target).toUpperCase()
        const [event, detail] = signalCopy[messageIndex.current % signalCopy.length]
        messageIndex.current += 1
        triggerSignal(`${event} / ${area}`, detail)
      })
    }, { threshold: .22, rootMargin: '-18% 0px -28% 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [pathname, triggerSignal])

  useEffect(() => () => {
    window.clearTimeout(signalTimer.current)
    window.clearTimeout(glitchTimer.current)
    document.querySelector('.app-root')?.classList.remove('is-glitching')
  }, [])

  return (
    <>
      <div className={`screen-glitch-overlay${glitching ? ' is-active' : ''}`} aria-hidden="true" />
      <aside className={`scroll-system-signal${signal ? ' is-visible' : ''}`} aria-live="polite" aria-atomic="true" aria-hidden={!signal}>
        <span className="signal-shield" aria-hidden="true">{signal ? <ShieldAlert size={17} /> : <ShieldCheck size={17} />}</span>
        <div className="signal-copy"><b>SIMULATED SYSTEM EVENT</b><strong>{signal?.title ?? 'PORTFOLIO NODE / READY'}</strong><p>{signal?.detail ?? 'Scroll to explore the portfolio.'}</p><small>VISUAL EFFECT ONLY · NO SYSTEM ACCESS</small></div>
        <span className="signal-clock">{signal?.time ?? 'READY'}</span>
        <i className="signal-timer" />
      </aside>
    </>
  )
}
