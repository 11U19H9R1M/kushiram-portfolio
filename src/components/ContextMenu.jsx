import { ArrowUpRight, Clipboard, Home, Mail, Terminal } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export function ContextMenu({ position, onClose, onOpenTerminal, onCopyEmail, onCopyLink }) {
  const menuRef = useRef(null)
  useEffect(() => {
    menuRef.current?.focus()
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="context-menu-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="system-context-menu" ref={menuRef} role="menu" tabIndex={-1} style={{ left: position.x, top: position.y }} aria-label="System context menu">
        <p>PORTFOLIO / QUICK ACTIONS</p>
        <Link role="menuitem" to="/" onClick={onClose}><Home size={15} /> Open dashboard</Link>
        <button role="menuitem" type="button" onClick={() => { onClose(); onOpenTerminal() }}><Terminal size={15} /> Open terminal <kbd>CTRL K</kbd></button>
        <button role="menuitem" type="button" onClick={() => { onClose(); onCopyEmail() }}><Mail size={15} /> Copy email address</button>
        <button role="menuitem" type="button" onClick={() => { onClose(); onCopyLink() }}><Clipboard size={15} /> Copy page link <ArrowUpRight size={13} /></button>
      </div>
    </div>
  )
}
