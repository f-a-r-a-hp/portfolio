import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrollable = h.scrollHeight - h.clientHeight
      setProgress(scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0)
      setScrolled(h.scrollTop > 12)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div
        style={{
          position: 'fixed', top: 0, left: 0, height: 3, zIndex: 1000,
          background: 'linear-gradient(90deg,var(--blue),var(--emerald))',
          width: `${progress}%`, transition: 'width .1s linear',
        }}
      />
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
          background: 'rgba(255,255,255,.78)', backdropFilter: 'blur(14px) saturate(160%)',
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
          boxShadow: scrolled ? '0 6px 24px -18px rgba(15,23,42,.25)' : 'none',
          transition: 'border-color .3s, box-shadow .3s',
        }}
      >
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 17, letterSpacing: '-.01em' }}>
            <span style={{
              width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,var(--blue),var(--sky))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14, fontWeight: 800,
              boxShadow: '0 6px 16px -6px rgba(37,99,235,.55)',
            }}>MF</span>
            Momtaz Farah
          </a>

          <nav style={{ display: 'flex', gap: 2, alignItems: 'center' }} className="desktop-nav">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href="#contact" className="btn btn-primary desktop-only">Let's Talk</a>
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="burger"
              style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid var(--line)', alignItems: 'center', justifyContent: 'center', background: '#fff', cursor: 'pointer' }}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className={`scrim ${menuOpen ? 'open' : ''}`} onClick={closeMenu} />
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button aria-label="Close menu" onClick={closeMenu} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
            <X size={22} />
          </button>
        </div>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>
        ))}
      </div>

      <style>{`
        .nav-link { padding:9px 14px; font-size:13.5px; font-weight:600; color:var(--slate); border-radius:8px; transition:.2s; }
        .nav-link:hover { color:var(--ink); background:var(--bg-soft); }
        .desktop-only { display:inline-flex; }
        .burger { display:none; }
        .mobile-menu {
          position:fixed; top:0; right:0; height:100vh; width:78%; max-width:340px;
          background:#fff; z-index:1100; box-shadow:-20px 0 60px -20px rgba(15,23,42,.35);
          transform:translateX(100%); transition:transform .35s cubic-bezier(.2,.7,.2,1);
          padding:26px 26px; display:flex; flex-direction:column; gap:6px;
        }
        .mobile-menu.open { transform:translateX(0); }
        .mobile-menu a { padding:14px 4px; font-weight:600; font-size:16px; border-bottom:1px solid var(--line); color:var(--ink); }
        .scrim { position:fixed; inset:0; background:rgba(15,23,42,.4); z-index:1050; opacity:0; pointer-events:none; transition:opacity .3s; }
        .scrim.open { opacity:1; pointer-events:auto; }
        @media (max-width: 860px) {
          .desktop-nav, .desktop-only { display:none !important; }
          .burger { display:flex !important; }
        }
      `}</style>
    </>
  )
}
