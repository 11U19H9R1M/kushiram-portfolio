import { Minimize2, Minus, Move, Square, X } from 'lucide-react'
import { useRef, useState } from 'react'

export function DraggableWindow({ title, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [minimized, setMinimized] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const [closed, setClosed] = useState(false)
  const drag = useRef(null)

  function startDrag(event) {
    if (event.target.closest('button') || maximized) return
    const parent = event.currentTarget.closest('.terminal-panel-section')
    if (!parent) return
    drag.current = { startX: event.clientX, startY: event.clientY, position, bounds: parent.getBoundingClientRect() }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event) {
    if (!drag.current) return
    const { startX, startY, position: startPosition, bounds } = drag.current
    const limitX = Math.max(0, (bounds.width - 280) / 2)
    const limitY = Math.max(0, (bounds.height - 180) / 2)
    setPosition({ x: Math.min(limitX, Math.max(-limitX, startPosition.x + event.clientX - startX)), y: Math.min(limitY, Math.max(-limitY, startPosition.y + event.clientY - startY)) })
  }

  if (closed) return <button className="restore-system-window" type="button" onClick={() => setClosed(false)}><Square size={14} /> Restore {title}</button>

  return (
    <article className={`system-window${minimized ? ' is-minimized' : ''}${maximized ? ' is-maximized' : ''}`} style={{ '--window-x': `${position.x}px`, '--window-y': `${position.y}px` }}>
      <header className="system-window-bar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
        <span className="window-drag-handle"><Move size={13} aria-hidden="true" /><i /><i /><i /></span><b>{title}</b><div className="window-controls"><button type="button" onClick={() => setMinimized((value) => !value)} aria-label={minimized ? 'Restore window' : 'Minimize window'}><Minus size={14} /></button><button type="button" onClick={() => setMaximized((value) => !value)} aria-label={maximized ? 'Restore window size' : 'Maximize window'}>{maximized ? <Minimize2 size={13} /> : <Square size={12} />}</button><button type="button" onClick={() => setClosed(true)} aria-label="Close window"><X size={14} /></button></div>
      </header>
      {!minimized && <div className="system-window-content">{children}</div>}
    </article>
  )
}
