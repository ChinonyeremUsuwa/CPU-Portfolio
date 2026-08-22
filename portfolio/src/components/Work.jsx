import { motion } from 'framer-motion';
import Section from './Section';

const ITEMS = [
  {
    tag: 'Training & QMS',
    title: 'Laboratory Management Services & Training Coordinator',
    org: 'ISN Medical — Biomedical Training School (IBTS)',
    body:
      'Built and delivered QMS documentation and audit training. Authored consolidated Clinical Chemistry SOPs designed to extend cleanly into Haematology and Microbiology.',
  },
  {
    tag: 'Partnerships',
    title: 'Laboratory Capacity-Building Proposals',
    org: 'YABATECH & LASUTH Engagements',
    body:
      'Drafted a student engagement proposal for YABATECH and a laboratory capacity partnership proposal for LASUTH.',
  },
  {
    tag: 'Research',
    title: 'Antioxidant Profiling of Momordica charantia',
    org: 'University of Lagos — Dissertation',
    body:
      'GC-MS and HPLC characterisation with IC50 determination, under Dr. R.A. Lawal.',
  },
  {
    tag: 'Diagnostics',
    title: 'PCR-Based Malaria Diagnostics',
    org: 'Nigerian Institute of Medical Research',
    body:
      'Protein purification and applied research spanning fertility and nutrition science.',
  },
];

export default function Work() {
  return (
    <Section id="work" eyebrow="Bench to Boardroom" title="Professional Work" dark>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.6rem' }}>
        {ITEMS.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              padding: '1.6rem',
              borderTop: '2px solid var(--coral)',
              background: 'rgba(246,241,231,0.04)',
            }}
          >
            <p className="mono-label" style={{ marginBottom: '0.7rem' }}>{it.tag}</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              {it.title}
            </h3>
            <p style={{ fontSize: '0.82rem', opacity: 0.6, marginBottom: '0.8rem' }}>{it.org}</p>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.82 }}>{it.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
