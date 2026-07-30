import { useState } from 'react'
import {
  ArrowRight,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const ref = useReveal()
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="wrap contact-grid">
        <div className="contact-info reveal">
          <span className="eyebrow">Let's Connect</span>

          <h2 style={{ marginTop: 14 }}>
            Open to internships, research roles and good conversations about AI.
          </h2>

          <p>
            Whether it's an internship, a research collaboration, or just a
            question about my work — I'd love to hear from you.
          </p>

          <div className="contact-item">
            <div className="ic">
              <Mail size={18} />
            </div>
            <div>
              <div className="k">Email</div>
              <div className="v">momtazfarahahmed@gmail.com</div>
            </div>
          </div>

          <div className="contact-item">
            <div className="ic">
              <Phone size={18} />
            </div>
            <div>
              <div className="k">Phone</div>
              <div className="v">01704-625253</div>
            </div>
          </div>

          <div className="contact-item">
            <div className="ic">
              <MapPin size={18} />
            </div>
            <div>
              <div className="k">Location</div>
              <div className="v">Uttara-18, Dhaka, Bangladesh</div>
            </div>
          </div>

          <div className="social-row">
            {/* GitHub */}
            <a
              href="https://github.com/f-a-r-a-hp"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/fa-rah-ah-med742"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            {/* Website */}
            <a
              href="#"
              className="social-btn"
              aria-label="Website"
            >
              <Globe size={18} />
            </a>
          </div>
        </div>

        <div className="reveal reveal-delay-1">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label>First name</label>
                <input type="text" placeholder="Jane" required />
              </div>

              <div className="field">
                <label>Last name</label>
                <input type="text" placeholder="Doe" required />
              </div>
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                placeholder="jane@company.com"
                required
              />
            </div>

            <div className="field">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Internship opportunity"
              />
            </div>

            <div className="field">
              <label>Message</label>
              <textarea
                placeholder="Tell me a little about the opportunity or question..."
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: 13,
              }}
            >
              {sent ? (
                'Sent — thank you!'
              ) : (
                <>
                  Send Message <ArrowRight size={15} />
                </>
              )}
            </button>

            <p className="form-note">
              This form is for demonstration — please reach out directly via
              email for now.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}