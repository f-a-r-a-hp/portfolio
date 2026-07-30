import { ArrowUp } from 'lucide-react'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{ background: '#0F172A', color: '#fff', padding: '56px 0 26px' }}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 40, flexWrap: 'wrap', paddingBottom: 36, borderBottom: '1px solid rgba(255,255,255,.1)' }}>
          <div>
            <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 17, color: '#fff' }}>
              <span style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,var(--blue),var(--sky))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14, fontWeight: 800 }}>MF</span>
              Momtaz Farah
            </a>
            <p style={{ color: '#94A3B8', fontSize: 13.5, marginTop: 12, maxWidth: 280 }}>
              Undergraduate Software Engineering student building at the intersection of AI, Machine Learning and Healthcare AI.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 64 }}>
            <div>
              <h5 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.08em', color: '#94A3B8', marginBottom: 14, fontWeight: 600 }}>Navigate</h5>
              {NAV.map((n) => (
                <a key={n.href} href={n.href} style={{ display: 'block', fontSize: 13.5, color: '#CBD5E1', marginBottom: 10 }}>{n.label}</a>
              ))}
            </div>
            <div>
              <h5 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.08em', color: '#94A3B8', marginBottom: 14, fontWeight: 600 }}>Connect</h5>
              <a href="mailto:momtazfarahahmed@gmail.com" style={{ display: 'block', fontSize: 13.5, color: '#CBD5E1', marginBottom: 10 }}>Email</a>
              <a href="#" style={{ display: 'block', fontSize: 13.5, color: '#CBD5E1', marginBottom: 10 }}>GitHub</a>
              <a href="#" style={{ display: 'block', fontSize: 13.5, color: '#CBD5E1', marginBottom: 10 }}>LinkedIn</a>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 24, flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#64748B', fontSize: 12.5 }}>© {new Date().getFullYear()} Momtaz Farah Ahmed. All rights reserved.</p>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
