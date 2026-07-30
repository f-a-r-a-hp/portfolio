import useReveal from '../hooks/useReveal'

const LANGS = [
  { name: 'Bangla', level: 'Native', width: '100%', note: 'Mother tongue, full fluency across all contexts.' },
  { name: 'English', level: 'Professional', width: '85%', note: 'Professional working proficiency — academic, technical and business communication.' },
]

export default function Languages() {
  const ref = useReveal()

  return (
    <section className="section section-soft" id="languages" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Communication</span>
          <h2>Languages</h2>
        </div>
        <div className="lang-grid">
          {LANGS.map((l, i) => (
            <div className={`lang-card reveal reveal-delay-${i}`} key={l.name}>
              <div className="lang-top"><h4>{l.name}</h4><span>{l.level}</span></div>
              <div className="lang-bar"><i style={{ width: l.width }} /></div>
              <p className="lang-note">{l.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
