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
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
            marginBottom: '1.4rem',
            maxWidth: '600px',
          }}
        >
          Let's talk research, laboratories, or the next scholarship deadline.
        </h2>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
          <a href="mailto:youremail@example.com" style={{ color: 'var(--coral)', textDecoration: 'none' }}>
            youremail@example.com
          </a>
          <a href="https://linkedin.com/in/yourprofile" style={{ color: 'var(--parchment-dim)', textDecoration: 'none' }}>
            LinkedIn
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
