import { ArrowUpRight, Code2, Radio } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectVisual } from './ProjectVisual.jsx'

export function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card${featured ? ' project-card-featured' : ''}`}>
      <ProjectVisual type={project.visual} name={project.name} />
      <div className="project-content">
        <div className="project-heading-line"><div><p className="project-category"><span>{project.number}</span>{project.category}</p><h3>{project.name}</h3></div><span className="project-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span></div>
        <p className="project-description">{project.description}</p>
        <div className="project-feature-block"><p>KEY FEATURES</p><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
        <ul className="project-stack" aria-label={`${project.name} technologies`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <div className="project-links">
          {project.repoUrl ? <a className="project-link-placeholder" href={project.repoUrl} target="_blank" rel="noreferrer"><Code2 size={14} aria-hidden="true" /><span>GitHub repository <b>↗</b></span></a> : <span className="project-link-placeholder"><Code2 size={14} aria-hidden="true" /><span>Repository link unavailable</span></span>}
          {project.demoUrl ? <a className="project-link-placeholder" href={project.demoUrl} target="_blank" rel="noreferrer"><Radio size={14} aria-hidden="true" /><span>Live demo <b>↗</b></span></a> : <span className="project-link-placeholder"><Radio size={14} aria-hidden="true" /><span>Live demo unavailable</span></span>}
          <Link className="project-open-button" to={`/projects/${project.slug}`}>Open case study <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  )
}
