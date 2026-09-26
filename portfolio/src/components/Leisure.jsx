import { motion } from 'framer-motion';
import Section from './Section';
import leisureGlam from '../assets/leisure-glam.jpg';
import leisureBeach from '../assets/leisure-beach.jpg';
import leisureService from '../assets/leisure-service.jpg';
import leisureCoffee from '../assets/leisure-coffee.jpg';
import leisureGraduation from '../assets/leisure-graduation.jpg';
import leisureGoofy from '../assets/leisure-goofy.jpg';
import leisureOutreach from '../assets/leisure-outreach.jpg';

const ITEMS = [
  { label: 'Football', note: 'Female Biochemistry Football Team' },
  { label: 'Fitness & Sport', note: 'Training as a discipline, not a diversion' },
  { label: 'Entrepreneurship', note: 'Building outside institutional walls' },
];

const PHOTOS = [
  {
    src: leisureGlam,
    alt: 'Precious smiling for a portrait',
    label: 'A little glamour',
    detail: 'Making room for joy, confidence, and a good photograph.',
  },
  {
    src: leisureBeach,
    alt: 'Precious enjoying a sunset at the beach',
    label: 'Sunset therapy',
    detail: 'The kind of fieldwork that requires no lab coat.',
  },
  {
    src: leisureService,
    alt: 'Precious taking part in a community service event',
    label: 'Service season',
    detail: 'Showing up, getting involved, and learning from the people around me.',
  },
  {
    src: leisureCoffee,
    alt: 'Precious enjoying a cup of coffee',
    label: 'Coffee break',
    detail: 'A quiet reset between big ideas and busy days.',
  },
  {
    src: leisureGraduation,
    alt: 'Precious smiling in graduation attire with an excellence award',
    label: 'Milestone mood',
    detail: 'Celebrating the work that made the moment possible.',
  },
  {
    src: leisureGoofy,
    alt: 'Precious smiling at a medical technology exhibition',
    label: 'Goofy science explorer',
    detail: 'Curiosity is serious business. The selfie does not have to be.',
  },
  {
    src: leisureOutreach,
    alt: 'Precious with a community outreach team',
    label: 'Purpose in motion',
    detail: 'Keeping people, service, and impact at the centre of the journey.',
  },
];

export default function Leisure() {
  return (
    <Section id="leisure" eyebrow="Off the Clock" title="Leisure, Interests & the Occasional Goofy Moment">
      <div
        className="leisure-photo-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          marginBottom: '2.8rem',
        }}
      >
        {PHOTOS.map((photo, i) => (
          <motion.figure
            key={photo.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            whileHover={{ y: -5 }}
            style={{ margin: 0 }}
          >
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                aspectRatio: '4 / 5',
                background: 'var(--navy-deep)',
                borderTop: '2px solid var(--coral)',
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  filter: 'saturate(0.9) contrast(1.03)',
                  transition: 'transform 0.5s ease',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(8,25,24,0.02) 42%, rgba(8,25,24,0.85) 100%)',
                }}
              />
              <p
                className="mono-label"
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  bottom: '0.7rem',
                  left: '0.75rem',
                  margin: 0,
                  color: 'var(--parchment)',
                }}
              >
                {photo.label}
              </p>
            </div>
            <figcaption style={{ paddingTop: '0.65rem', fontSize: '0.8rem', lineHeight: 1.5, opacity: 0.68 }}>
              {photo.detail}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <div
        className="leisure-split"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(220px, 0.85fr) minmax(0, 1.5fr)',
          gap: '2rem',
          alignItems: 'start',
          paddingTop: '1.6rem',
          borderTop: '1px solid rgba(22,33,31,0.14)',
        }}
      >
        <div>
          <p className="mono-label" style={{ marginBottom: '0.65rem' }}>The human side</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', lineHeight: 1.2, fontStyle: 'italic' }}>
            I am Precious, a woman, determined to make my mark in this world and I am passionate about saving lives
          </p>
        </div>
        <div className="leisure-items-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1.5rem' }}>
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 500 }}>{it.label}</p>
              <p style={{ fontSize: '0.85rem', opacity: 0.6, marginTop: '0.3rem', lineHeight: 1.5 }}>{it.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
