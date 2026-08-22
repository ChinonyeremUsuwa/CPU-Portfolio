import { motion } from 'framer-motion';
import Section from './Section';

const VENTURES = [
  {
    name: 'Pathex Education Foundation',
    role: 'Co-Founder',
    body:
      'Mentorship and scholarship access for underprivileged secondary students, including sustained engagement with Asoland College in Shasha, Alimosho.',
  },
  {
    name: 'Pristeneoil',
    role: 'Founder',
    body:
      'A natural oils and skincare venture — applying formulation and ingredient science outside the clinical laboratory.',
  },
];

export default function Ventures() {
  return (
    <Section id="ventures" eyebrow="Beyond the Bench" title="Ventures & Social Impact">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.8rem' }}>
        {VENTURES.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.5rem', fontWeight: 500, marginBottom: '0.3rem' }}>
              {v.name}
            </h3>
            <p className="mono-label" style={{ marginBottom: '0.9rem' }}>{v.role}</p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.78, maxWidth: '480px' }}>{v.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
