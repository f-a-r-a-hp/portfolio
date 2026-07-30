import { ArrowRight, Download } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import heroProfile from '../assets/images/profile1.jpg'
export default function Hero() {
  const ref = useReveal()

  return (
    <section className="hero" id="home" ref={ref}>
      <div className="hero-grid-lines" />
      <div className="wrap hero-inner">
        <div>
          <div className="status-chip reveal">
            <span className="status-dot" />
            Open to internships & research roles
          </div>
          <h1 className="reveal reveal-delay-1">
            Building at the intersection of <span className="accent">software engineering</span> and applied AI.
          </h1>
          <p className="lede reveal reveal-delay-2">
            I'm Momtaz Farah Ahmed, an undergraduate Software Engineering student focused on
            Machine Learning, Computer Vision, and Healthcare AI — turning research ideas into
            working systems.
          </p>
          <div className="hero-actions reveal reveal-delay-2">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={15} />
            </a>
            <a
              href="#"
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault()
                alert('Add your CV file link here to enable downloads.')
              }}
            >
              Download CV <Download size={15} />
            </a>
          </div>
          <div className="hero-stats reveal reveal-delay-3">
            <div className="hero-stat">
              <b>3+</b>
              <span>Full-stack projects</span>
            </div>
            <div className="hero-stat">
              <b>3.82</b>
              <span>Current CGPA</span>
            </div>
            <div className="hero-stat">
              <b>1</b>
              <span>Active research study</span>
            </div>
          </div>
        </div>

        <div className="reveal reveal-delay-2">
        <div className="dossier">
            <div className="dossier-photo-wrap">
              <img
                src={heroProfile}
                alt="Momtaz Farah Ahmed"
                className="profile-image"
              />
            </div>

            <div className="dossier-tag">
              <span className="dot" />
              <span>Available for work</span>
            </div>
            <div className="dossier-meta">
              <div className="dossier-cell">
                <div className="k">Focus</div>
                <div className="v">AI &amp; ML</div>
              </div>
              <div className="dossier-cell">
                <div className="k">Based in</div>
                <div className="v">Dhaka, BD</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
