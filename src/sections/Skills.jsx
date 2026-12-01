import { BrainCircuit, Code2, Database, ServerCog, Wrench, Braces } from 'lucide-react'
import { Reveal } from '../components/Reveal.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { skillGroups } from '../data/portfolio.js'

const categoryIcons = [Braces, Code2, ServerCog, Database, BrainCircuit, Wrench]

export function Skills() {
  return (
    <section className="skills-section section-pad" id="skills" aria-labelledby="skills-heading" data-scroll-signal data-signal-name="skills matrix">
      <div className="page-shell">
        <SectionHeading index="02" eyebrow="TOOLS FOR THE WORK" title="MY TECHNICAL ARSENAL." titleId="skills-heading" summary="A growing toolkit across interfaces, backend systems, data, and intelligent applications." />
        <div className="skills-grid">{skillGroups.map((group, index) => { const Icon = categoryIcons[index]; return <Reveal as="article" className={`skill-card skill-card-${index + 1}`} delay={index * 70} key={group.number}><div className="skill-card-head"><span className="skill-number">{group.number} / {String(skillGroups.length).padStart(2, '0')}</span><span className="skill-icon"><Icon size={19} strokeWidth={1.5} aria-hidden="true" /></span></div><h3>{group.title}</h3><p className="skill-description">{group.description}</p><ul className="skill-list">{group.skills.map((skill) => <li key={skill}><span className="skill-marker" aria-hidden="true" />{skill}</li>)}</ul><p className="skill-application"><span>HOW IT FITS</span>{group.appliedTo}</p><span className="skill-card-corner" aria-hidden="true">↗</span></Reveal> })}</div>
        <p className="skills-footnote"><span>↳</span> A living toolkit—always learning, always evolving.</p>
      </div>
    </section>
  )
}
