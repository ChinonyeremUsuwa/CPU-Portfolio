import { motion } from 'framer-motion';
import HexMotif from './HexMotif';

// ─────────────────────────────────────────────────────────────────
// LAB PHOTO PLACEHOLDER
// To use your real photo: drop the image file into /src/assets/
// (e.g. lab-photo.jpg), then replace the `background` line below with:
//   background: `linear-gradient(180deg, rgba(8,25,24,0.55), rgba(8,25,24,0.88)), url(${labPhoto})`
// after adding: import labPhoto from '../assets/lab-photo.jpg';
// ─────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-end',
        color: 'var(--parchment)',
        background:
          'linear-gradient(180deg, rgba(8,25,24,0.35) 0%, rgba(8,25,24,0.72) 65%, var(--navy-deep) 100%), repeating-linear-gradient(135deg, #16302e 0px, #16302e 2px, #0e2624 2px, #0e2624 60px)',
        overflow: 'hidden',
      }}
    >
      {/* Placeholder marker so it's obvious this is a stand-in */}
      <div
        style={{
          position: 'absolute',
          top: '1.2rem',
          right: '1.2rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.1em',
          color: 'rgba(246,241,231,0.55)',
          border: '1px dashed rgba(246,241,231,0.35)',
          padding: '0.3rem 0.6rem',
          borderRadius: '3px',
        }}
      >
        [ lab photo placeholder — swap in /src/assets ]
      </div>

      {/* Ambient hex field */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.12, pointerEvents: 'none' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <HexMotif
            key={i}
            size={60 + (i % 3) * 20}
            stroke="var(--parchment)"
            style={{
              position: 'absolute',
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
            }}
          />
        ))}
      </div>

      <div style={{ position: 'relative', padding: '0 6vw 5.5rem', maxWidth: '900px' }}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mono-label"
          style={{ marginBottom: '1.1rem' }}
        >
          Biochemist · Laboratory Quality Science · Lagos, Nigeria
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: 'clamp(2.3rem, 6vw, 4.4rem)',
            lineHeight: 1.05,
            marginBottom: '1.3rem',
          }}
        >
          Chinonyerem Precious Usuwa
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(1.05rem, 2.2vw, 1.4rem)',
            maxWidth: '640px',
            color: 'var(--parchment-dim)',
            lineHeight: 1.55,
          }}
        >
          I trace molecules to understand disease, and I build the systems that let laboratories
          trust their own results. Between a pipette and a policy document, the work is the same:
          reduce uncertainty, one careful measurement at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            display: 'flex',
            gap: '2.4rem',
            marginTop: '2.4rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            color: 'var(--parchment-dim)',
            flexWrap: 'wrap',
          }}
        >
          <span>CGPA 4.78/5.0 · 1st Class</span>
          <span>Top 3% · Rank 4/140</span>
          <span>University of Lagos</span>
        </motion.div>
      </div>
    </section>
  );
}
