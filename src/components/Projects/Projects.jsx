import { useState } from 'react'
import { projects } from '../../data/projects'
import useReveal from '../../hooks/useReveal'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import './Projects.css'


export default function Projects() {
  const ref = useReveal([])
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section className="section section-soft" id="projects" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Selected Work</span>
          <h2>Projects</h2>
          <p>
            Full-stack systems built to solve practical operational problems, from campus
            transport to retail and healthcare logistics. Click any card for the full write-up.
          </p>
        </div>

        <div className="proj-grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setActiveProject}
              style={{ transitionDelay: `${i * 0.08}s` }}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  )
}
