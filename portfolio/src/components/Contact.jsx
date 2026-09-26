import HexMotif from './HexMotif';

export default function Contact() {
  return (
    <footer
      id="contact"
      style={{
        background: 'var(--navy-deep)',
        color: 'var(--parchment)',
        padding: '5rem 6vw 3rem',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <HexMotif size={30} stroke="var(--coral)" style={{ marginBottom: '1.4rem' }} />
        <div className="contact-links" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
          <a href="mailto:preciouschinonye315@gmail.com" style={{ color: 'var(--coral)', textDecoration: 'none' }}>
            preciouschinonye315@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/precious-usuwa/" target="_blank" rel="noreferrer" style={{ color: 'var(--parchment-dim)', textDecoration: 'none' }}>
            LinkedIn
          </a>
          <a href="tel:+2349069768776" style={{ color: 'var(--parchment-dim)', textDecoration: 'none' }}>
            Phone: +2349069768776
          </a>
          <a href="https://wa.me/2348182013221" target="_blank" rel="noreferrer" style={{ color: 'var(--parchment-dim)', textDecoration: 'none' }}>
            WhatsApp: +2348182013221
          </a>
          <span style={{ color: 'var(--parchment-dim)' }}>Lagos, Nigeria</span>
        </div>
        <p style={{ marginTop: '3rem', fontSize: '0.75rem', opacity: 0.4, fontFamily: 'var(--font-mono)' }}>
          © {new Date().getFullYear()} Chinonyerem Precious Usuwa
        </p>
      </div>
    </footer>
  );
}
