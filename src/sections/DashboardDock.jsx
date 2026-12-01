import { Activity, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Code2, ContactRound, FileText, Layers3, Network, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { experience, navigation, projects, skillGroups } from '../data/portfolio.js'

const moduleIcons = {
  '/about': UserRound,
  '/skills': Layers3,
  '/projects': Code2,
  '/experience': BriefcaseBusiness,
  '/achievements': BadgeCheck,
  '/activity': Activity,
  '/resume': FileText,
  '/contact': ContactRound,
  '/github': Code2,
  '/linkedin': Network,
}

export function DashboardDock() {
  const metrics = [
    { label: 'PROJECT MODULES', value: String(projects.length).padStart(2, '0') },
    { label: 'SKILL DOMAINS', value: String(skillGroups.length).padStart(2, '0') },
    { label: 'RESUME-LISTED ROLES', value: String(experience.length).padStart(2, '0') },
  ]

  return (
    <section className="dashboard-dock-section" aria-labelledby="dashboard-dock-heading" data-scroll-signal data-signal-name="portfolio modules">
      <div className="page-shell dashboard-dock">
        <header className="dashboard-dock-head">
          <div><p className="eyebrow-code">// SYSTEM / QUICK ACCESS</p><h2 id="dashboard-dock-heading">CHOOSE A MODULE<span>.</span></h2></div>
          <span className="dashboard-online"><i /> PORTFOLIO NODE / ONLINE</span>
        </header>
        <div className="dashboard-metrics">{metrics.map((metric) => <div key={metric.label}><span>{metric.label}</span><b>{metric.value}</b></div>)}<div className="metric-unavailable"><span>PUBLIC PROFILE PAGES</span><b>02 LINKED</b></div></div>
        <nav className="dashboard-module-grid" aria-label="Portfolio modules">
          {navigation.filter((item) => item.href !== '/').map((item) => {
            const Icon = moduleIcons[item.href] ?? Code2
            return <Link className="dashboard-module" to={item.href} key={item.href}><span><Icon size={18} aria-hidden="true" /></span><small>/{item.number}</small><b>{item.label}</b><ArrowUpRight size={15} aria-hidden="true" /></Link>
          })}
        </nav>
      </div>
    </section>
  )
}
