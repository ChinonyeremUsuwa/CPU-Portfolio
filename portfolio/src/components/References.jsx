import { motion } from 'framer-motion';
import Section from './Section';
import isnLineManagerReference from '../assets/reference-isn-line-manager.png';
import justineEgbeReference from '../assets/reference-justine-egbe.png';

const REFERENCES = [
  {
    image: isnLineManagerReference,
    alt: 'Feedback from an ISN Medical line manager about Precious',
    label: 'ISN Medical · Line Manager',
    title: 'Performance that earns trust',
    copy: 'Recognized for professionalism, commitment, coordination, and the confidence to take ownership of improvement work.',
  },
  {
    image: justineEgbeReference,
    alt: 'Recommendation for Precious from Justine Egbe',
    label: 'Justine Egbe · Adjunct Lecturer — Biochemistry',
    title: 'Curiosity with follow-through',
    copy: 'A recommendation that speaks to independent learning, scientific discipline, resourcefulness, and the ability to turn ideas into meaningful work.',
  },
];

export default function References() {
  return (
    <Section id="references" eyebrow="Trusted Voices" title="What people say about Precious">
      <div style={{ display: 'grid', gap: '2rem' }}>
        {REFERENCES.map((reference, i) => (
          <motion.figure
            key={reference.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            style={{
              margin: 0,
              padding: '1rem',
              border: '1px solid rgba(22,33,31,0.14)',
              borderTop: '2px solid var(--coral)',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.35)',
            }}
          >
            <a
              href={reference.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open full reference from ${reference.label}`}
              style={{ display: 'block', textDecoration: 'none' }}
            >
              <img
                src={reference.image}
                alt={reference.alt}
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  background: '#fff',
                }}
              />
            </a>
            <figcaption
              className="reference-caption"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px, 0.7fr) minmax(0, 1.3fr)',
                gap: '1.5rem',
                alignItems: 'start',
                padding: '1.2rem 0.2rem 0.15rem',
              }}
            >
              <div>
                <p className="mono-label" style={{ marginBottom: '0.45rem' }}>{reference.label}</p>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.2 }}>
                  {reference.title}
                </h3>
              </div>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, opacity: 0.75 }}>
                {reference.copy}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}