import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { experience, profile } from '../data/portfolio.js'
import { Workflow } from '../sections/Workflow.jsx'

export function ExperiencePage() {
  return (
    <>
      <PageIntro index="05" route="experience" title={<>WORK.<br /><span>STUDY. BUILD.</span></>} description="A resume-listed internship and engineering education, with dates and details grounded in the supplied resume." />
      <section className="section-pad experience-page-section" data-scroll-signal data-signal-name="work and education"><div className="page-shell">
        <p className="section-eyebrow"><span>01</span> WORK EXPERIENCE / INTERNSHIP</p>
        <div className="timeline-list">{experience.map((item, index) => <Reveal as="article" className="timeline-entry" delay={index * 70} key={`${item.organization}-${item.role}`}><div className="timeline-marker"><BriefcaseBusiness size={17} aria-hidden="true" /></div><div className="timeline-entry-top"><span className="eyebrow-code">{item.period}</span><span className="timeline-kind">INTERNSHIP / 01</span></div><h2>{item.role}</h2><p className="timeline-org">{item.organization} <i>·</i> {item.organizationDescription}</p><ul className="timeline-tech">{item.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul><ul className="timeline-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></Reveal>)}</div>
        <div className="education-feature experience-education"><span className="education-emblem"><GraduationCap size={28} aria-hidden="true" /></span><div><p className="eyebrow-code">ACADEMIC RECORD / 01</p><h2>{profile.education.degree}</h2><p>{profile.education.institution} <i>·</i> {profile.education.location}</p><p className="education-details">{profile.education.period} <i>·</i> {profile.education.result}</p></div><span className="education-status">EDUCATION</span></div>
      </div></section>
      <Workflow />
      <section className="next-step page-shell" data-scroll-signal data-signal-name="skills gateway"><span className="eyebrow-code">// NEXT SESSION</span><p>Explore the tools behind the work.</p><Link to="/skills">Open technical arsenal <ArrowUpRight size={15} aria-hidden="true" /></Link></section>
    </>
  )
}
