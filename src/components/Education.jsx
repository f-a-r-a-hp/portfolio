import useReveal from '../hooks/useReveal'

const TIMELINE = [
  {
    num: '03', current: true,
    title: 'Bachelor of Science in Software Engineering',
    inst: 'Daffodil International University',
    year: 'Currently Studying',
    badge: { text: 'CGPA 3.82', tone: 'ongoing' },
  },
  {
    num: '02',
    title: 'Higher Secondary Certificate (HSC)',
    inst: 'Narsingdi Government College',
    year: '2020',
    badge: { text: 'GPA 5.00', tone: 'done' },
  },
  {
    num: '01',
    title: 'Secondary School Certificate (SSC)',
    inst: "Narsingdi Government Girls' High School",
    year: '2018',
    badge: { text: 'GPA 5.00', tone: 'done' },
  },
]

export default function Education() {
  const ref = useReveal()

  return (
    <section className="section section-soft" id="education" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Academic Path</span>
          <h2>Education</h2>
          <p>A steady academic record building toward specialization in software engineering and applied AI.</p>
        </div>
        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div className={`t-item ${item.current ? 'current' : ''} reveal reveal-delay-${i + 1}`} key={item.num}>
              <div className="t-dot">{item.num}</div>
              <div className="t-card">
                <div>
                  <h3>{item.title}</h3>
                  <div className="inst">{item.inst}</div>
                </div>
                <div className="t-right">
                  <div className="t-year">{item.year}</div>
                  <span className={`t-badge ${item.badge.tone}`}>{item.badge.text}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
