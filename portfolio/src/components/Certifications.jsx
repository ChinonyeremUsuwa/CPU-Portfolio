import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';
import certExcellence from '../assets/cert-excellence.jpg';
import certResearchMethodology from '../assets/cert-research-methodology.jpg';
import certNimrTraining from '../assets/cert-nimr-training.jpg';
import certOrganicChemistry from '../assets/cert-organic-chemistry.jpg';
import certBscBiochemistry from '../assets/cert-bsc-biochemistry.jpg';
import certDataAnalytics from '../assets/cert-data-analytics.jpg';
import certHelixBiogen from '../assets/cert-helix-biogen.jpg';
import certCfyeBusiness from '../assets/cert-cfye-business-incubator.jpg';
import HexMotif from './HexMotif';

const CERTS = [
  {
    title: 'B.Sc. Biochemistry — First Class Honours',
    issuer: 'University of Lagos',
    year: '2024',
    image: certBscBiochemistry,
    copy: 'A rigorous foundation in biochemical, cellular, chemical, and molecular science.',
  },
  {
    title: 'Industrial Training in Biochemistry & Nutrition',
    issuer: 'Nigerian Institute of Medical Research',
    year: '2023',
    image: certNimrTraining,
    copy: 'Hands-on laboratory experience shaped by research, discipline, and trusted supervision.',
  },
  {
    title: 'Data Analytics Coding Bootcamp',
    issuer: 'The Visiola Foundation — STEM Education for African Girls',
    year: '2025',
    image: certDataAnalytics,
    copy: 'Practical data analytics training using SQL and Python, completed through a women-focused coding bootcamp.',
  },
  {
    title: 'Introduction to Molecular Biology, Bioinformatics & Molecular Modeling',
    issuer: 'Helix Biogen Institute',
    year: '2023',
    image: certHelixBiogen,
    mark: 'helix',
    copy: 'A focused introduction to molecular biology, bioinformatics, and molecular modeling that deepened my interest in disease biology.',
  },
  {
    title: 'CFYE Dream-to-Business Incubator Program',
    issuer: 'Shecluded · CFYE',
    year: '2023',
    image: certCfyeBusiness,
    copy: 'Entrepreneurship training that built practical knowledge, essential skills, and experience for a thriving business journey.',
  },
  {
    title: 'Research Methodology Training',
    issuer: 'Health, Environment & Development Foundation',
    year: '2023',
    image: certResearchMethodology,
    copy: 'Training in the thinking, methods, and evidence behind meaningful scientific work.',
  },
  {
    title: 'Organic Chemistry Competition',
    issuer: 'Professor Alo Organic Chemistry Competition',
    year: '2021',
    image: certOrganicChemistry,
    copy: 'An early expression of curiosity and confidence in the language of molecules.',
  },
  {
    title: 'Award of Excellence',
    issuer: 'Foursquare Gospel Church in Nigeria',
    year: '2024',
    image: certExcellence,
    copy: 'Recognition for academic excellence, diligence, and a first-class achievement.',
  },
];

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedCertificate]);

  return (
    <Section id="certifications" eyebrow="Verified Competencies" title="Certifications & Credentials">
      <div
        className="certificate-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.1rem',
        }}
      >
        {CERTS.map((c, i) => (
          <motion.button
            key={c.title}
            type="button"
            onClick={() => setSelectedCertificate(c)}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            whileHover={{ y: -4, borderColor: 'var(--coral)' }}
            style={{
              display: 'block',
              color: 'inherit',
              cursor: 'pointer',
              width: '100%',
              padding: 0,
              textAlign: 'left',
              font: 'inherit',
              overflow: 'hidden',
              border: '1px solid rgba(22,33,31,0.14)',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.35)',
            }}
          >
            <div style={{ position: 'relative', height: '180px', padding: '0.75rem', background: 'rgba(22,33,31,0.08)', borderBottom: '1px solid rgba(22,33,31,0.12)' }}>
              <img
                className="certificate-image"
                src={c.image}
                alt={`${c.title} certificate`}
                style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }}
              />
              {c.mark === 'helix' && (
                <span style={{ position: 'absolute', top: '0.7rem', left: '0.7rem' }}>
                  <HexMotif size={54} stroke="var(--coral)" />
                </span>
              )}
              <span
                className="mono-label"
                style={{
                  position: 'absolute',
                  right: '0.8rem',
                  bottom: '0.65rem',
                  padding: '0.25rem 0.4rem',
                  color: 'var(--parchment)',
                  background: 'rgba(14,42,43,0.88)',
                }}
              >
                View scan
              </span>
            </div>
            <div className="certificate-card-body" style={{ padding: '1.2rem 1.3rem 1.35rem' }}>
              <p className="mono-label" style={{ marginBottom: '0.6rem' }}>{c.year}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.35rem', lineHeight: 1.3 }}>
                {c.title}
              </h3>
              <p style={{ fontSize: '0.85rem', opacity: 0.65, marginBottom: '0.7rem' }}>{c.issuer}</p>
              <p style={{ fontSize: '0.86rem', lineHeight: 1.5, opacity: 0.78 }}>{c.copy}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <div
        className="impact-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
          marginTop: '2rem',
        }}
      >
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          style={{
            padding: '1.5rem',
            borderTop: '2px solid var(--sage)',
            background: 'rgba(124,152,133,0.12)',
          }}
          className="impact-card"
        >
          <p className="mono-label" style={{ marginBottom: '0.7rem' }}>SDG 3 / Good health & well-being</p>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 600, lineHeight: 1.2, marginBottom: '0.75rem' }}>
            Science that reaches people
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.65, opacity: 0.8 }}>
            My work connects with SDG 3 through the practical side of better health: supporting malaria diagnostics, assisting fertility and nutrition research, contributing to diabetes awareness, and strengthening the quality systems that help laboratories produce dependable results.
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.08 }}
          style={{
            position: 'relative',
            overflow: 'hidden',
            padding: '1.5rem',
            borderTop: '2px solid var(--coral)',
            background: 'rgba(235,115,91,0.1)',
          }}
          className="impact-card"
        >
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', opacity: 0.8 }}>
            <HexMotif size={54} stroke="var(--coral)" />
          </div>
          <p className="mono-label" style={{ marginBottom: '0.7rem' }}>Research direction / Disease biology</p>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 600, lineHeight: 1.2, marginBottom: '0.75rem', maxWidth: '75%' }}>
            Curious about what disease reveals at the molecular level
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.65, opacity: 0.8, maxWidth: '90%' }}>
            Disease research interests me because it brings together biochemistry, cell biology, diagnostics, and public health. I am especially drawn to the molecular mechanisms behind disease and the possibility of translating careful laboratory work into earlier understanding, stronger evidence, and better care.
          </p>
        </motion.article>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="certificate-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedCertificate(null);
            }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              display: 'grid',
              placeItems: 'center',
              padding: '1.5rem',
              background: 'rgba(8,25,24,0.84)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <motion.div
              className="certificate-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              style={{
                position: 'relative',
                width: 'min(960px, 100%)',
                maxHeight: 'calc(100vh - 3rem)',
                overflow: 'auto',
                padding: '1rem',
                background: 'var(--parchment)',
                color: 'var(--ink)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
              }}
            >
              <button
                className="certificate-modal-close"
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate viewer"
                style={{
                  position: 'absolute',
                  top: '0.7rem',
                  right: '0.7rem',
                  zIndex: 1,
                  width: '2.1rem',
                  height: '2.1rem',
                  border: '1px solid rgba(22,33,31,0.25)',
                  borderRadius: '50%',
                  color: 'var(--ink)',
                  background: 'rgba(246,241,231,0.88)',
                  fontSize: '1.25rem',
                  cursor: 'pointer',
                }}
              >
                ×
              </button>
              <img
                src={selectedCertificate.image}
                alt={`${selectedCertificate.title} certificate enlarged`}
                style={{ display: 'block', width: '100%', height: 'auto', background: '#fff' }}
              />
              <div style={{ padding: '1rem 0.25rem 0.15rem' }}>
                <p className="mono-label" style={{ marginBottom: '0.35rem' }}>{selectedCertificate.year} · {selectedCertificate.issuer}</p>
                <h3 id="certificate-modal-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 600 }}>
                  {selectedCertificate.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
