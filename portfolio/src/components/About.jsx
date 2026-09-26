import { motion } from 'framer-motion';
import HexMotif from './HexMotif';
import labPhoto from '../assets/lab-photo.jpg';

const COURSE_INTERESTS = [
  'Biotechnology',
  'Clinical Biochemistry',
  'Genetics and Genetic Engineering',
  'Molecular Biology',
  'Bio-Membranes',
  'Enzymology',
  'Pharmacological Biochemistry',
  'Toxicology',
];

export default function About() {
  return (
    <section
      id="top"
      className="about-hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-end',
        color: 'var(--parchment)',
        background:
          `linear-gradient(180deg, rgba(8,25,24,0.35) 0%, rgba(8,25,24,0.72) 65%, var(--navy-deep) 100%), url(${labPhoto})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden',
      }}
    >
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

      <div className="about-content" style={{ position: 'relative', padding: '0 6vw 5.5rem', maxWidth: '900px' }}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mono-label"
          style={{ marginBottom: '1.1rem' }}
        >
          Biochemist · Laboratory Operations and Quality Management · Lagos, Nigeria
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="about-courses"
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
          I care about making science work better, reliable and useful to people. My work is driven by a desire to reduce gaps, strengthen systems, and create environments where every result can be trusted and every process can lead to better outcomes. I’m curious by nature, deliberate in my work, and passionate about turning knowledge into meaningful impact.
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
          {COURSE_INTERESTS.map((course) => (
            <span key={course}>{course}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
