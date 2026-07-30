import useReveal from '../hooks/useReveal'

const TAGS = ['Artificial Intelligence', 'Machine Learning', 'Healthcare AI', 'Computer Vision', 'Medical Imaging', 'Explainable AI', 'Deep Learning']

export default function Research() {
  const ref = useReveal()

  return (
    <section className="section" id="research" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow" style={{ color: '#2563EB' }}>Research</span>
          <h2>Active Research</h2>
        </div>
        <div className="research-card reveal">
          <div className="research-inner">
            <span className="eyebrow">Ongoing Study</span>
            <h3>
              Multimodal Clinical Decision Support for Prostate Cancer Active Surveillance Using
              Foundation Model MRI Embeddings and Explainable AI
            </h3>
            <div className="research-tags">
              {TAGS.map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
