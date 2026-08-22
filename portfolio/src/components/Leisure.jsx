import { motion } from 'framer-motion';
import Section from './Section';

const ITEMS = [
  { label: 'Football', note: 'Female Biochemistry Football Team' },
  { label: 'Fitness & Sport', note: 'Training as a discipline, not a diversion' },
  { label: 'Entrepreneurship', note: 'Building outside institutional walls' },
];

export default function Leisure() {
  return (
    <Section id="leisure" eyebrow="Off the Clock" title="Leisure & Interests">
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
        {ITEMS.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 500 }}>{it.label}</p>
            <p style={{ fontSize: '0.85rem', opacity: 0.6, marginTop: '0.3rem' }}>{it.note}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
