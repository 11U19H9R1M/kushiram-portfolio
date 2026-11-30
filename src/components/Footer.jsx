import { ArrowUpRight, Code2, Network, Share2, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navigation, profile } from '../data/portfolio.js'

const currentYear = new Date().getFullYear()

export function Footer({ onOpenTerminal, onShare }) {
  return (
    <footer className="site-footer">
      <div className="footer-closer" aria-hidden="true"><span>CODE.</span><span>CREATE.</span><span>REPEAT<span>.</span></span></div>
      <div className="page-shell footer-main">
        <Link className="footer-wordmark" to="/"><span className="wordmark-symbol">KG</span><span>{profile.shortName}<small>SOFTWARE DEVELOPER</small></span></Link>
        <nav className="footer-nav" aria-label="Footer navigation">{navigation.map((item) => <Link to={item.href} key={item.href}>{item.label}</Link>)}</nav>
        <div className="footer-socials">
          <a href={`mailto:${profile.email}`}><span aria-hidden="true">@</span>{profile.email}</a>
          {profile.links.linkedin ? <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Network size={14} aria-hidden="true" />LinkedIn</a> : <span><Network size={14} aria-hidden="true" />LinkedIn link not provided</span>}
          {profile.links.github ? <a href={profile.links.github} target="_blank" rel="noreferrer"><Code2 size={14} aria-hidden="true" />GitHub</a> : <span><Code2 size={14} aria-hidden="true" />GitHub link not provided</span>}
        </div>
      </div>
      <div className="page-shell footer-utility"><button type="button" onClick={onOpenTerminal}><Terminal size={14} /> Open terminal <kbd>CTRL K</kbd></button><button type="button" onClick={onShare}><Share2 size={14} /> Share portfolio</button></div>
      <div className="page-shell footer-bottom"><span>© {currentYear} {profile.name.toUpperCase()}</span><span>DESIGNED & DEVELOPED WITH INTENTION</span><Link to="/">BACK TO HOME <ArrowUpRight size={13} aria-hidden="true" /></Link></div>
    </footer>
  )
}
