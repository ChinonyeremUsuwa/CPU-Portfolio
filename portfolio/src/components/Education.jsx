import { motion } from 'framer-motion';
import Section from './Section';
import HexMotif from './HexMotif';

const STAGES = [
  {
    period: '2019 — 2024',
    place: 'University of Lagos',
    role: 'B.Sc. Biochemistry, First Class Honours',
    detail:
      'CGPA 4.78/5.0 — ranked 4th of 140. Dissertation profiled the antioxidant activity of Momordica charantia using GC-MS, HPLC and IC50 determination.',
  },
  {
    period: '2024',
    place: 'Nigerian Institute of Medical Research (NIMR)',
    role: 'Research Intern',
    detail:
      'PCR-based malaria diagnostics, protein purification, and applied research across fertility and nutrition.',
  },
  {
    period: '2025 — Present',
    place: 'ISN Medical — Biomedical Training School',
    role: 'NYSC Placement — Lab Management Services & Training Coordinator',
    detail:
      'ISO 15189:2022 quality systems, SOP architecture, and training delivery across clinical laboratory science.',
  },
  {
    period: 'Targeting 2027',
    place: 'University of Cambridge',
    role: 'MPhil, Biological Sciences (Biomolecular Science)',
    detail: 'Application in progress — Mastercard Foundation Scholars Program as primary funding route.',
  },
];

export default function Education() {
  return (
    <Section id="education" eyebrow="Reaction Pathway" title="Education & Formation">
      <div style={{ position: 'relative' }}>
        {/* connecting bond line */}
        <div
          style={{
            position: 'absolute',
            left: '13px',
            top: '10px',
            bottom: '10px',
            width: '1.5px',
            background: 'linear-gradient(180deg, var(--coral), var(--sage))',
            opacity: 0.4,
          }}
        />
        {STAGES.map((s, i) => (
          <motion.div
            key={s.place}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '28px 1fr',
              gap: '1.4rem',
              marginBottom: '2.6rem',
              position: 'relative',
            }}
          >
            <div style={{ paddingTop: '2px' }}>
              <HexMotif size={28} stroke="var(--coral)" filled={i === STAGES.length - 1} />
            </div>
            <div>
              <p className="mono-label" style={{ marginBottom: '0.3rem' }}>{s.period}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>
                {s.place}
              </h3>
              <p style={{ fontSize: '0.95rem', fontWeight: 500, margin: '0.15rem 0 0.5rem', opacity: 0.85 }}>
                {s.role}
              </p>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, opacity: 0.75, maxWidth: '640px' }}>
                {s.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
