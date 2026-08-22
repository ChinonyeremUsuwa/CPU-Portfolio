import { motion } from 'framer-motion';
import Section from './Section';

// Add/remove entries here. `file` is optional — link to a PDF you've
// placed in /public/certs/yourfile.pdf, e.g. file: '/certs/iso15189.pdf'
const CERTS = [
  { title: 'ISO 15189:2022 Quality Management Systems', issuer: 'ISN Medical / IBTS', year: '2025', file: null },
  { title: 'QMS Documentation & Audit Basics', issuer: 'ISN Medical', year: '2025', file: null },
  { title: 'Clinical Chemistry Analytical SOPs — Author', issuer: 'ISN Medical', year: '2025', file: null },
  { title: 'Biochemistry, First Class Honours', issuer: 'University of Lagos', year: '2024', file: null },
];

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="Verified Competencies" title="Certifications & Credentials">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.1rem',
        }}
      >
        {CERTS.map((c, i) => (
          <motion.a
            key={c.title}
            href={c.file || undefined}
            target={c.file ? '_blank' : undefined}
            rel={c.file ? 'noreferrer' : undefined}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            whileHover={{ y: -4, borderColor: 'var(--coral)' }}
            style={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              cursor: c.file ? 'pointer' : 'default',
              padding: '1.4rem',
              border: '1px solid rgba(22,33,31,0.14)',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.35)',
            }}
          >
            <p className="mono-label" style={{ marginBottom: '0.6rem' }}>{c.year}</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.35rem', lineHeight: 1.3 }}>
              {c.title}
            </h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.65 }}>{c.issuer}</p>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
