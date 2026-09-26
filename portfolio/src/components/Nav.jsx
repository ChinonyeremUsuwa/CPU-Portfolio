import { useState, useEffect } from 'react';
import HexMotif from './HexMotif';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#references', label: 'References' },
  { href: '#work', label: 'Work' },
  { href: '#ventures', label: 'Ventures' },
  { href: '#leisure', label: 'Leisure' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener('scroll', onScroll);
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, []);

  return (
    <nav
      className={`site-nav${menuOpen ? ' is-open' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled ? '0.9rem 6vw' : '1.6rem 6vw',
        background: scrolled ? 'rgba(246, 241, 231, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(22,33,31,0.08)' : '1px solid transparent',
        transition: 'all 0.35s ease',
      }}
    >
      <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
        <HexMotif size={22} stroke="var(--coral)" />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.06em', color: 'var(--ink)' }}>
          C.P. USUWA
        </span>
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-toggle-lines" aria-hidden="true" />
      </button>
      <div id="primary-navigation" style={{ display: 'flex', gap: '1.8rem' }} className={`nav-links${menuOpen ? ' is-open' : ''}`}>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{
              fontSize: '0.82rem',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              color: 'var(--ink)',
              textDecoration: 'none',
              opacity: 0.75,
            }}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
