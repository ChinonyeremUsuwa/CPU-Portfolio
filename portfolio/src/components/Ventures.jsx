import { motion } from 'framer-motion';
import Section from './Section';
import pathExImage from '../assets/pathex-education-impact.png';
import pristeneoilImage from '../assets/pristeneoil-product.jpg';

const VENTURES = [
  {
    name: 'Pathex Education Foundation',
    role: 'Co-Founder',
    image: pathExImage,
    alt: 'PathEx Education Impact Programme poster',
    body:
      'Mentorship and scholarship access for underprivileged secondary students, including sustained engagement with Asoland College in Shasha, Alimosho.',
    link: 'https://pathex.vercel.app/',
    linkLabel: 'Visit PathEx website',
  },
  {
    name: 'Pristeneoil',
    role: 'Founder',
    image: pristeneoilImage,
    alt: 'Pristeneoil coconut oil products photographed by the sea',
    body:
      'Ensuring that only natural products are distributed to tackle the harsh chemicals that affect women, especially in skincare.',
    link: 'https://www.instagram.com/pristeneoil/',
    linkLabel: 'View Instagram',
  },
];

export default function Ventures() {
  return (
    <Section id="ventures" eyebrow="Beyond the Bench" title="Ventures & Social Impact">
      <div className="ventures-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.8rem' }}>
        {VENTURES.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              overflow: 'hidden',
              borderTop: '2px solid var(--coral)',
              background: 'rgba(255,255,255,0.34)',
            }}
          >
            <div
              className="venture-media"
              style={{
                display: 'grid',
                placeItems: 'center',
                minHeight: '360px',
                padding: '1rem',
                background: 'var(--navy-deep)',
              }}
            >
              <img
                src={v.image}
                alt={v.alt}
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  maxHeight: '420px',
                  objectFit: 'contain',
                }}
              />
            </div>
            <div style={{ padding: '1.45rem 1.5rem 1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.5rem', fontWeight: 500, marginBottom: '0.3rem' }}>
                {v.name}
              </h3>
              <p className="mono-label" style={{ marginBottom: '0.9rem' }}>{v.role}</p>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.78, maxWidth: '480px' }}>{v.body}</p>
              <a
                href={v.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginTop: '1.2rem',
                  padding: '0.65rem 0.85rem',
                  border: '1px solid var(--coral)',
                  color: 'var(--ink)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.08em',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                }}
              >
                {v.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
