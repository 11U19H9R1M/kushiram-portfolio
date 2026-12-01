import { Activity, ArrowUpRight, Code2, Database, Radio, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { experience, profile, projects, skillGroups } from '../data/portfolio.js'

const metrics = [
  { label: 'PROJECT INVENTORY', value: projects.length, note: 'Listed project modules' },
  { label: 'SKILL DOMAINS', value: skillGroups.length, note: 'Technology categories' },
  { label: 'WORK RECORDS', value: experience.length, note: 'Résumé-listed roles' },
]

const analyticsPanels = [
  {
    title: 'GITHUB / ACTIVITY',
    icon: Code2,
    link: profile.links.github,
    page: '/github',
    unavailable: 'Public profile and repository showcase',
    note: 'A live public GitHub snapshot is available on the dedicated profile page.',
    linkLabel: 'Open GitHub showcase',
  },
  {
    title: 'LEETCODE / STATS',
    icon: Activity,
    link: profile.links.leetcode,
    unavailable: 'Problem-solving statistics unavailable',
    note: profile.links.leetcode ? 'A LeetCode profile is linked, but live statistics are not connected.' : 'Add a LeetCode profile URL before displaying problem counts or rankings.',
    linkLabel: 'Open LeetCode profile',
  },
]

export function ActivityPage() {
  return (
    <>
      <PageIntro index="07" route="activity" title={<>SYSTEM<br /><span>ACTIVITY.</span></>} description="A grounded snapshot of the work and profiles currently represented in this portfolio." />
      <section className="section-pad activity-section" data-scroll-signal data-signal-name="activity dashboard">
        <div className="page-shell">
          <div className="activity-metrics">
            {metrics.map((metric, index) => (
              <Reveal as="article" delay={index * 70} key={metric.label}>
                <span>{metric.label}</span><b>{String(metric.value).padStart(2, '0')}</b><small>{metric.note}</small>
              </Reveal>
            ))}
          </div>
          <div className="activity-dashboards">
            {analyticsPanels.map((panel, index) => {
              const Icon = panel.icon
              return (
                <Reveal as="article" className="analytics-window" delay={index * 90} key={panel.title}>
                  <header><span><Icon size={16} aria-hidden="true" /> {panel.title}</span><b className={`data-unavailable${panel.link ? ' is-linked' : ''}`}><i /> {panel.link ? 'LINKED' : 'UNLINKED'}</b></header>
                  <div className="analytics-empty">
                    <span className={`analytics-icon${index ? ' analytics-icon-cyan' : ''}`}><Icon size={25} aria-hidden="true" /></span>
                    <p>{panel.unavailable}</p><small>{panel.note}</small>
                    {panel.page ? <Link to={panel.page}>{panel.linkLabel} <ArrowUpRight size={14} /></Link> : panel.link ? <a href={panel.link} target="_blank" rel="noreferrer">{panel.linkLabel} <ArrowUpRight size={14} /></a> : <span className="unavailable-status">PROFILE LINK NOT PROVIDED</span>}
                  </div>
                  <div className="analytics-footer"><span>DATA SOURCE</span><b>{panel.link ? 'PROFILE LINK' : 'NOT CONNECTED'}</b></div>
                </Reveal>
              )
            })}
          </div>
          <Reveal className="activity-log">
            <div><p className="eyebrow-code">// LOCAL PORTFOLIO INDEX</p><h2>WHAT’S ON THE SYSTEM</h2></div>
            <div className="activity-log-list">
              <p><Database size={15} /><span>PostgreSQL API development</span><b>CANDIHIRE</b></p>
              <p><Radio size={15} /><span>AI-enabled candidate workflows</span><b>PROJECT MODULE</b></p>
              <p><ShieldAlert size={15} /><span>Computer vision and response scenarios</span><b>PROJECT MODULE</b></p>
            </div>
          </Reveal>
          <div className="activity-next"><span>Want the actual code modules?</span><Link to="/projects">Open project lab <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>
    </>
  )
}
