import { Compass } from 'lucide-react'
import useReveal from '../hooks/useReveal'

export default function Experience() {
  const ref = useReveal()

  return (
    <section className="section section-soft" id="experience" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Career Journey</span>
          <h2>Experience</h2>
        </div>
        <div className="exp-card reveal">
          <div className="ic"><Compass size={24} /></div>
          <h3>Currently seeking internship, research, and collaboration opportunities.</h3>
          <p>
            I'm early in my career and actively looking for roles where I can apply my software
            engineering and AI skills to real problems while continuing to learn from experienced
            teams.
          </p>
        </div>
      </div>
    </section>
  )
}
