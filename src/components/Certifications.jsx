import { BadgePlus, Calendar } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import certificateImage from '../assets/images/aws-certificate.jpg'

export default function Certifications() {
  const ref = useReveal()

  return (
    <section className="section" id="certifications" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Credentials</span>
          <h2>Certifications</h2>
          <p>Verified training and credentials that support my technical foundation.</p>
        </div>

        <div className="cert-grid">

          <a
            href={certificateImage}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card reveal"
          >
            <div className="cert-img-wrap">
              <img
                src={certificateImage}
                alt="AWS Academy Machine Learning Foundations Certificate"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>

            <div className="cert-info">
              <div className="issuer">AWS Academy</div>
              <h4>Machine Learning Foundations – Training Badge</h4>
              <div className="meta">
                <Calendar size={13} />
                Issued 04/29/2026 · 20 hours
              </div>
            </div>
          </a>

          <div className="cert-placeholder reveal reveal-delay-1">
            <div className="ic">
              <BadgePlus size={18} />
            </div>
            <span>More certifications coming soon</span>
          </div>

          <div className="cert-placeholder reveal reveal-delay-2">
            <div className="ic">
              <BadgePlus size={18} />
            </div>
            <span>More certifications coming soon</span>
          </div>

        </div>
      </div>
    </section>
  )
}