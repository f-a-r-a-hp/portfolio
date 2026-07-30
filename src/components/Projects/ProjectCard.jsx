import { useState } from 'react'
import { Github, ExternalLink, Eye } from 'lucide-react'

export default function ProjectCard({ project, onOpen, style }) {
  const [loaded, setLoaded] = useState(false)

  const stop = (e) => e.stopPropagation()

  return (
    <article
      className="proj-card reveal"
      style={style}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen(project)
      }}
      aria-label={`View details for ${project.title}`}
    >
      <div className="proj-card-media">
        {!loaded && <div className="img-skeleton" />}
        <img
          src={project.image}
          alt={`${project.title} preview`}
          onLoad={() => setLoaded(true)}
          className={loaded ? 'is-loaded' : ''}
          loading="lazy"
        />
        <span className="proj-card-number">{project.number} / 03</span>
        <span className="proj-card-status">
          <span className="dot" /> {project.status}
        </span>
        <div className="proj-card-viewdetails">
          <span><Eye size={15} /> View Details</span>
        </div>
      </div>

      <div className="proj-card-body">
        <h3>{project.title}</h3>
        <p className="proj-desc">{project.description}</p>
        <div className="proj-tags">
          {project.technologies.map((t) => <span key={t}>{t}</span>)}
        </div>

        <div className="proj-card-actions">
          <a
            href={project.github || undefined}
            target="_blank"
            rel="noreferrer"
            className={`proj-icon-btn ${!project.github ? 'is-disabled' : ''}`}
            onClick={(e) => { stop(e); if (!project.github) e.preventDefault() }}
            aria-disabled={!project.github}
            title={project.github ? 'View on GitHub' : 'GitHub repository not linked yet'}
          >
            <Github size={14} /> Code
          </a>
          <a
            href={project.liveDemo || undefined}
            target="_blank"
            rel="noreferrer"
            className={`proj-icon-btn ${!project.liveDemo ? 'is-disabled' : ''}`}
            onClick={(e) => { stop(e); if (!project.liveDemo) e.preventDefault() }}
            aria-disabled={!project.liveDemo}
            title={project.liveDemo ? 'Open live demo' : 'Live demo not linked yet'}
          >
            <ExternalLink size={14} /> Demo
          </a>
          <button
            type="button"
            className="proj-icon-btn primary"
            onClick={(e) => { stop(e); onOpen(project) }}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  )
}
