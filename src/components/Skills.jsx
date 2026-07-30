import { BrainCircuit, Database, GitBranch, LayoutTemplate, Sparkles, Terminal, Wrench } from 'lucide-react'
import useReveal from '../hooks/useReveal'

const GROUPS = [
  { icon: Terminal, title: 'Programming Languages', tags: ['C', 'C++', 'Java', 'Python', 'PHP', 'JavaScript', 'SQL'] },
  { icon: LayoutTemplate, title: 'Web Technologies', tags: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Laravel', 'Blade'] },
  { icon: Database, title: 'Database', tags: ['MySQL', 'SQLite'] },
  { icon: GitBranch, title: 'Software Engineering', tags: ['OOP', 'Data Structures', 'Algorithms', 'SDLC', 'REST API'] },
  { icon: BrainCircuit, title: 'Artificial Intelligence', tags: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Transfer Learning', 'CNN', 'Swin Transformer', 'XGBoost', 'Grad-CAM', 'SHAP'] },
  { icon: Wrench, title: 'Tools', tags: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Draw.io', 'Figma', 'XAMPP'] },
  { icon: Sparkles, title: 'Soft Skills', tags: ['Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Research', 'Time Management'], span3: true },
]

export default function Skills() {
  const ref = useReveal()

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Capabilities</span>
          <h2>Skills</h2>
          <p>A blend of software engineering fundamentals, applied AI tooling, and the soft skills that make research and teams work.</p>
        </div>
        <div className="skills-grid">
          {GROUPS.map((g, i) => (
            <div className={`skill-card reveal reveal-delay-${(i % 3) + 1} ${g.span3 ? 'span-3' : ''}`} key={g.title}>
              <div className="head">
                <div className="ic"><g.icon size={18} /></div>
                <h4>{g.title}</h4>
              </div>
              <div className="tag-row">
                {g.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
