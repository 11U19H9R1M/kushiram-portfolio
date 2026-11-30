import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navigation, profile } from '../data/portfolio.js'

export function Navbar({ onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => { if (event.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner page-shell">
        <Link className="wordmark" to="/" onClick={closeMenu} aria-label={`${profile.shortName}, home`}>
          <span className="wordmark-symbol" aria-hidden="true">K<span>G</span></span>
          <span className="wordmark-name">{profile.shortName}<small>PORTFOLIO V2.0</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <nav id="primary-navigation" className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => <NavLink key={item.href} end={item.href === '/'} to={item.href} onClick={closeMenu} className={({ isActive }) => isActive ? 'is-active' : undefined} aria-label={`[${item.number}] ${item.label}`}><span aria-hidden="true">[{item.number}]</span> {item.label}</NavLink>)}
          <button className="terminal-trigger" type="button" onClick={() => { closeMenu(); onOpenTerminal?.() }}><Terminal size={15} aria-hidden="true" /><span>Terminal</span><kbd>CTRL K</kbd></button>
          <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>Let’s Talk <ArrowUpRight size={15} aria-hidden="true" /></NavLink>
        </nav>
      </div>
    </header>
  )
}
