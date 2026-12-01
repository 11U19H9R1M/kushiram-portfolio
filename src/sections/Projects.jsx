import { ArrowDownRight, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { Reveal } from '../components/Reveal.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { projects } from '../data/portfolio.js'

export function Projects({ preview = false }) {
  const [query, setQuery] = useState('')
  const [technology, setTechnology] = useState('all')
  const allTechnologies = useMemo(() => [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) => a.localeCompare(b)), [])
  const filteredProjects = useMemo(() => projects.filter((project) => {
    const matchesTechnology = technology === 'all' || project.technologies.includes(technology)
    const terms = [project.name, project.category, project.description, ...project.features, ...project.technologies].join(' ').toLowerCase()
    return matchesTechnology && terms.includes(query.trim().toLowerCase())
  }), [query, technology])
  const visibleProjects = preview ? projects.slice(0, 3) : filteredProjects

  return (
    <section className={`projects-section section-pad${preview ? ' is-preview' : ''}`} id={preview ? 'featured-projects' : 'projects'} aria-labelledby="projects-heading" data-scroll-signal data-signal-name={preview ? 'featured projects' : 'project lab'}>
      <div className="page-shell">
        <SectionHeading index={preview ? '01' : '04'} eyebrow={preview ? 'SELECTED BUILDS / FEATURED' : 'PROJECT LAB / MODULE INDEX'} title={preview ? <>THINGS I’VE<br />BUILT<span className="title-accent">.</span></> : 'PROJECT LAB.'} titleId="projects-heading" summary="Selected work across career and healthcare tools, voice-driven document editors, rescue dashboards, and personal archives." />
        {!preview && <div className="project-filters"><label className="project-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Search projects</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search project modules…" /><button type="button" aria-label="Clear project search" onClick={() => setQuery('')} disabled={!query}><X size={14} /></button></label><label className="project-filter-select"><span>STACK FILTER</span><select value={technology} onChange={(event) => setTechnology(event.target.value)}><option value="all">All technologies</option>{allTechnologies.map((item) => <option value={item} key={item}>{item}</option>)}</select></label><span className="project-result-count">{filteredProjects.length} / {projects.length} MODULES</span></div>}
        <div className="projects-list">{visibleProjects.map((project, index) => <Reveal key={project.number} className="project-reveal" delay={index % 2 ? 90 : 0}><ProjectCard project={project} featured={index === 0} /></Reveal>)}</div>
        {visibleProjects.length === 0 && <p className="project-empty-state" role="status">No project module matches that search. Clear the query or choose another stack.</p>}
        <div className="projects-endnote"><span>PROJECT SET / {String(projects.length).padStart(2, '0')}</span><i /><Link to={preview ? '/projects' : '/contact'}>{preview ? 'Open all projects' : 'Have a project in mind?'} <ArrowDownRight size={15} aria-hidden="true" /></Link></div>
      </div>
    </section>
  )
}
