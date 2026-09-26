import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Section from './Section';
import HexMotif from './HexMotif';

const STAGES = [
  {
    period: '2019 — 2024',
    place: 'University of Lagos',
    role: 'B.Sc. Biochemistry, First Class Honours',
    detail:
      'Deliberately built a foundation in biochemistry, cell biology, chemistry, and molecular science through focused study and practical laboratory learning.',
  },
  {
    period: '2024',
    place: 'Nigerian Institute of Medical Research (NIMR)',
    role: 'Research Intern',
    detail:
      'Developed hands-on laboratory process skills in PCR-based malaria diagnostics and protein purification, earned supervisors’ trust, and assisted with fertility and nutrition research projects.',
  },
  {
    period: '2025 — 2026',
    place: 'ISN Medical — Biomedical Training School',
    role: 'NYSC Placement — Lab Management Services & Training Coordinator',
    detail:
      'ISO 15189:2022 quality systems, SOP architecture, and training delivery across clinical laboratory science.',
  },
  {
    period: '2026 — Present',
    place: 'ISN Medical — Public-Private Partnership Laboratories',
    role: 'Lab Management Officer',
    featured: true,
    detail:
      'I manage the operations of public-private-partnership laboratories, keeping their people, processes, and day-to-day services aligned.',
  },
  {
    period: 'Academic Direction',
    place: "Master's Studies",
    role: 'Bio-Molecular Research and Diagnostics',
    detail:
      "Seeking a master's degree to deepen my training in molecular techniques and contribute to meaningful research and diagnostic solution.",
  },
];

export default function Education() {
  const formationRef = useRef(null);
  const firstNodeRef = useRef(null);
  const lastNodeRef = useRef(null);
  const [connector, setConnector] = useState(null);

  useLayoutEffect(() => {
    const measureConnector = () => {
      if (!formationRef.current || !firstNodeRef.current || !lastNodeRef.current) return;

      const formationRect = formationRef.current.getBoundingClientRect();
      const firstRect = firstNodeRef.current.getBoundingClientRect();
      const lastRect = lastNodeRef.current.getBoundingClientRect();
      const tipInset = firstRect.height * (3 / 40);
      const top = firstRect.top - formationRect.top + tipInset;
      const bottom = lastRect.bottom - formationRect.top - tipInset;

      setConnector({ top, height: Math.max(0, bottom - top) });
    };

    measureConnector();
    window.addEventListener('resize', measureConnector);
    return () => window.removeEventListener('resize', measureConnector);
  }, []);

  return (
    <Section id="education" eyebrow="Reaction Pathway" title="Education & Formation">
      <div ref={formationRef} style={{ position: 'relative' }}>
        {connector && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '13px',
              top: `${connector.top}px`,
              height: `${connector.height}px`,
              width: '1.5px',
              background: 'linear-gradient(180deg, var(--coral), var(--sage))',
              opacity: 0.4,
              pointerEvents: 'none',
            }}
          />
        )}
        {STAGES.map((s, i) => (
          <motion.div
            className="education-stage"
            key={s.place}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '28px 1fr',
              gap: '1.4rem',
              marginBottom: i === STAGES.length - 1 ? 0 : '2.6rem',
              position: 'relative',
            }}
          >
            <div
              className="education-node"
              ref={i === 0 ? firstNodeRef : i === STAGES.length - 1 ? lastNodeRef : undefined}
              style={{ width: '28px', height: '28px' }}
            >
              <HexMotif size={28} stroke="var(--coral)" filled={Boolean(s.featured)} />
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
