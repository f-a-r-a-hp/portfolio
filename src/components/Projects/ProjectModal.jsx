import { useEffect, useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Github, Lightbulb, Wrench, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  const [slide, setSlide] = useState(0)
  const images = [project.image, ...project.gallery]

  useEffect(() => {
    setSlide(0)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setSlide((s) => (s + 1) % images.length)
      if (e.key === 'ArrowLeft') setSlide((s) => (s - 1 + images.length) % images.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  const next = () => setSlide((s) => (s + 1) % images.length)
  const prev = () => setSlide((s) => (s - 1 + images.length) % images.length)

  return (
    <div className="proj-modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="proj-modal" role="dialog" aria-modal="true" aria-label={`${project.title} details`}>
        <button className="proj-modal-close" onClick={onClose} aria-label="Close project details">
          <X size={18} />
        </button>

        <div className="proj-modal-gallery">
          <img key={slide} src={images[slide]} alt={`${project.title} screenshot ${slide + 1}`} />
          {images.length > 1 && (
            <>
              <button className="proj-modal-gallery-nav prev" onClick={prev} aria-label="Previous screenshot">
                <ChevronLeft size={20} />
              </button>
              <button className="proj-modal-gallery-nav next" onClick={next} aria-label="Next screenshot">
                <ChevronRight size={20} />
              </button>
              <div className="proj-modal-dots">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={i === slide ? 'active' : ''}
                    onClick={() => setSlide(i)}
                    aria-label={`Go to screenshot ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="proj-modal-body">
          <div className="proj-modal-eyebrow-row">
            <span className="eyebrow">Project {project.number} / 03</span>
            <span className="proj-modal-status"><span className="dot" /> {project.status}</span>
          </div>
          <h2>{project.title}</h2>
          <p className="lede">{project.fullDescription}</p>

          <div className="proj-modal-section">
            <h4>Features</h4>
            <ul className="proj-modal-feature-list">
              {project.features.map((f) => (
                <li key={f}><CheckCircle2 size={16} /> {f}</li>
              ))}
            </ul>
          </div>

          <div className="proj-modal-section">
            <h4>Technologies Used</h4>
            <div className="proj-tags">
              {project.technologies.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>

          <div className="proj-modal-section">
            <h4><Wrench size={13} style={{ verticalAlign: -2, marginRight: 6 }} />Challenges</h4>
            <div className="proj-modal-callout">{project.challenges}</div>
          </div>

          <div className="proj-modal-section">
            <h4><Lightbulb size={13} style={{ verticalAlign: -2, marginRight: 6 }} />What I Learned</h4>
            <div className="proj-modal-callout">{project.learned}</div>
          </div>

          <div className="proj-modal-actions">
            <a
              href={project.github || undefined}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-ghost ${!project.github ? 'is-disabled' : ''}`}
              onClick={(e) => { if (!project.github) e.preventDefault() }}
              aria-disabled={!project.github}
            >
              <Github size={15} /> {project.github ? 'View Repository' : 'Repository not linked yet'}
            </a>
            <a
              href={project.liveDemo || undefined}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-primary ${!project.liveDemo ? 'is-disabled' : ''}`}
              onClick={(e) => { if (!project.liveDemo) e.preventDefault() }}
              aria-disabled={!project.liveDemo}
            >
              <ExternalLink size={15} /> {project.liveDemo ? 'View Live Demo' : 'Live demo not linked yet'}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
