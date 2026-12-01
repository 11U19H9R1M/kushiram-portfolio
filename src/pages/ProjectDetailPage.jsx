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
        description={`${project.name} · ${project.category}. Product scope, interface details, and the recorded technology inventory.`}
      />
      <section className="project-case-page section-pad" data-scroll-signal data-signal-name={`${project.name} case study`}>
        <div className="page-shell">
          <Link className="case-back-link" to="/projects"><ArrowLeft size={15} aria-hidden="true" /> Back to all projects</Link>
          <div className="case-hero-grid">
            <ProjectVisual type={project.visual} name={project.name} screenshot={project.screenshot} />
            <div className="case-hero-copy">
              <p className="eyebrow-code">MODULE / {project.number} · {project.category}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div className="case-external-links">
                {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Code2 size={15} /> Repository <ArrowUpRight size={14} /></a>}
                {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer"><Radio size={15} /> Live demo <ArrowUpRight size={14} /></a>}
                {!project.repoUrl && !project.demoUrl && <Link to="/github"><Code2 size={15} /> Browse public repositories <ArrowUpRight size={14} /></Link>}
              </div>
            </div>
          </div>

          <div className="case-detail-grid">
            <article className="case-detail-panel">
              <p className="eyebrow-code">01 / PRODUCT NOTES</p>
              <h3>What this project covers</h3>
              <p className="case-overview">{project.overview}</p>
              <ul className="case-feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </article>
            <article className="case-detail-panel case-notes-panel">
              <p className="eyebrow-code">02 / EXPERIENCE FLOW</p>
              <h3>How a user moves through it</h3>
              <ol className="case-workflow-list">{project.workflow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
            </article>
          </div>

          <section className="stack-map-panel" aria-labelledby="stack-map-title" data-scroll-signal data-signal-name={`${project.name} stack map`}>
            <div className="stack-map-heading">
              <div><p className="eyebrow-code">03 / {project.technologyLabel ?? 'STACK MAP'}</p><h3 id="stack-map-title">{project.technologyLabel === 'CAPABILITY TAGS' ? 'Capabilities shown' : 'Technologies on record'}</h3></div>
              <span>{project.technologyNote ?? 'Technology inventory from the portfolio project record.'}</span>
            </div>
            <div className="stack-map-visual" role="img" aria-label={`${project.technologyLabel === 'CAPABILITY TAGS' ? 'Capability' : 'Technology'} inventory for ${project.name}: ${project.technologies.join(', ')}.`}>
              <div className="stack-map-root"><Code2 size={18} aria-hidden="true" /><span>{project.name}</span><small>{project.technologyLabel === 'CAPABILITY TAGS' ? 'PRODUCT CAPABILITIES' : 'PROJECT MODULE'}</small></div>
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
