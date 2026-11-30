import { ArrowLeft, ArrowUpRight, Code2, Radio } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.jsx'
import { ProjectVisual } from '../components/ProjectVisual.jsx'
import { NotFoundPage } from './NotFoundPage.jsx'
import { projects } from '../data/portfolio.js'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <NotFoundPage />

  return (
    <>
      <PageIntro
        index="04"
        route={`projects/${project.slug}`}
        title={<>PROJECT<br /><span>CASE STUDY.</span></>}
        description={`${project.name} · ${project.category}. Project notes are limited to the information currently supplied.`}
      />
      <section className="project-case-page section-pad">
        <div className="page-shell">
          <Link className="case-back-link" to="/projects"><ArrowLeft size={15} aria-hidden="true" /> Back to all projects</Link>
          <div className="case-hero-grid">
            <ProjectVisual type={project.visual} name={project.name} />
            <div className="case-hero-copy">
              <p className="eyebrow-code">MODULE / {project.number} · {project.category}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div className="case-external-links">
                {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noreferrer"><Code2 size={15} /> Repository <ArrowUpRight size={14} /></a> : <span><Code2 size={15} /> Repository link not provided</span>}
                {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer"><Radio size={15} /> Live demo <ArrowUpRight size={14} /></a> : <span><Radio size={15} /> Live demo not provided</span>}
              </div>
            </div>
          </div>

          <div className="case-detail-grid">
            <article className="case-detail-panel">
              <p className="eyebrow-code">01 / CAPABILITIES</p>
              <h3>Feature set</h3>
              <ul className="case-feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </article>
            <article className="case-detail-panel case-notes-panel">
              <p className="eyebrow-code">02 / ENGINEERING NOTES</p>
              <h3>Implementation details</h3>
              <p>Project-specific architecture and development challenge notes were not included in the supplied project information. This page keeps those details open until they can be verified.</p>
            </article>
          </div>

          <section className="stack-map-panel" aria-labelledby="stack-map-title">
            <div className="stack-map-heading">
              <div><p className="eyebrow-code">03 / STACK MAP</p><h3 id="stack-map-title">Technologies on record</h3></div>
              <span>Inventory only · no verified runtime flow supplied</span>
            </div>
            <div className="stack-map-visual" role="img" aria-label={`Technology inventory for ${project.name}: ${project.technologies.join(', ')}. This is not a verified architecture diagram.`}>
              <div className="stack-map-root"><Code2 size={18} aria-hidden="true" /><span>{project.name}</span><small>PROJECT MODULE</small></div>
              <div className="stack-map-nodes">{project.technologies.map((technology, index) => <span key={technology} style={{ '--node-index': index }}>{technology}</span>)}</div>
            </div>
          </section>

          <nav className="case-project-nav" aria-label="Project case study navigation">
            <span>PROJECT SET / {String(projects.length).padStart(2, '0')}</span>
            <Link to="/projects">Return to project lab <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>
    </>
  )
}
