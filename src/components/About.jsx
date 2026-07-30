import { Brain, Code2, HeartPulse, Users } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import profileImage from '../assets/images/profile.jpg';
const PILLARS = [
  { icon: Code2, title: 'Software Engineering', text: 'Solid fundamentals in OOP, data structures, and full-stack development.' },
  { icon: Brain, title: 'Applied AI/ML', text: 'Hands-on with deep learning, computer vision, and explainable AI.' },
  { icon: HeartPulse, title: 'Healthcare AI', text: 'Researching clinical decision support using foundation models.' },
  { icon: Users, title: 'Collaboration', text: 'Comfortable working across research, engineering, and product.' },
]

export default function About() {
  const ref = useReveal()

  return (
    <section className="section" id="about" ref={ref}>
      <div className="wrap about-grid">
        <div className="reveal">
          <div className="about-portrait">
            <img
              src={profileImage}
              alt="Momtaz Farah Ahmed"
              className="profile-image"
              />
            </div>
          <div className="about-pillars">
            {PILLARS.map((p) => (
              <div className="pillar" key={p.title}>
                <div className="ic"><p.icon size={18} /></div>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal reveal-delay-1">
          <span className="eyebrow">About Me</span>
          <h2 style={{ fontSize: 'clamp(26px,3.4vw,36px)', fontWeight: 800, letterSpacing: '-.02em', margin: '14px 0 24px' }}>
            An undergraduate Software Engineering student building toward AI research.
          </h2>
          <div className="about-copy">
            <p>
              I'm currently pursuing a BSc in Software Engineering at Daffodil International
              University, where I've spent the last few years building full-stack systems and
              gradually shifting my focus toward machine learning and applied AI.
            </p>
            <p>
              My projects range from campus logistics to retail management to healthcare-adjacent
              tools, and I'm currently contributing to an active research study on multimodal
              clinical decision support for prostate cancer active surveillance.
            </p>
            <p>
              I care most about building things that hold up under real use — clean data models,
              sensible permissions, and interfaces that don't get in the way of the person using
              them.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
