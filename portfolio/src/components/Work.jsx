import { motion } from 'framer-motion';
import Section from './Section';
import HexMotif from './HexMotif';
import workProfile from '../assets/work-profile.jpg';
import workTeam from '../assets/work-team.jpg';
import workTeamSteps from '../assets/work-team-steps.jpg';
import workConference from '../assets/work-conference.jpg';
import workOutreach from '../assets/work-outreach.jpg';

const ITEMS = [
  {
    id: 'training-sops-audits',
    tag: 'Training, SOPs & Audits',
    title: 'Laboratory Training, SOPs & Audit Coordination',
    org: 'ISN Medical — Biomedical Training School (IBTS)',
    body:
      'Coordinated laboratory trainings, wrote SOPs, and audited laboratories across Clinical Chemistry, Haematology, and Microbiology.',
  },
  {
    id: 'isn-lab-management',
    tag: 'Operations & Quality',
    title: 'Lab Management Officer',
    org: 'ISN Medical — Public-Private Partnership Laboratories · 2026 — Present',
    featured: true,
    body:
      'I manage the operations of public-private-partnership laboratories, coordinating the systems and people that keep laboratory services reliable.',
  },
  {
    id: 'capacity-building',
    tag: 'Partnerships',
    title: 'Laboratory Capacity-Building Proposals',
    org: 'YABATECH & LASUTH Engagements',
    body:
      'Drafted a student engagement proposal for YABATECH and a laboratory capacity partnership proposal for LASUTH.',
  },
  {
    id: 'momordica-research',
    tag: 'Research',
    title: (
      <>
        Antioxidant Profiling of <em>Momordica charantia</em>
      </>
    ),
    org: 'University of Lagos — Dissertation',
    body: (
      <>
        Investigated <em>Momordica charantia</em> for antioxidant activity, finding that aqueous extracts showed stronger activity and contained potentially bioactive compounds.
      </>
    ),
    link: 'https://docs.google.com/document/d/1JybgsmVUDg10HgNSJVRnOw3w4bJ0APld/edit?usp=drive_link&ouid=117848097340202605118&rtpof=true&sd=true',
    linkLabel: 'View research paper',
  },
  {
    id: 'cancer-term-paper',
    tag: 'Research',
    title: 'Cancer Biology Term Paper',
    org: 'Independent academic research',
    body:
      'Examined molecular cancer biomarkers and how multi-marker approaches, including liquid biopsy, can improve cancer detection and monitoring.',
    link: 'https://docs.google.com/document/d/1poI-j7qF52vtovu5r0MfJKR0ajyW5-W9/edit?usp=sharing&ouid=117848097340202605118&rtpof=true&sd=true',
    linkLabel: 'View research paper',
  },
  {
    id: 'malaria-diagnostics',
    tag: 'Diagnostics',
    title: 'PCR-Based Malaria Diagnostics',
    org: 'Nigerian Institute of Medical Research',
    body:
      'Built hands-on laboratory process skills in PCR-based diagnostics and protein purification, earned supervisors’ trust, and assisted with fertility and nutrition research projects.',
    link: 'https://drive.google.com/file/d/1U2zPu22P76vwQ8mxZpU3Zl63AH1oPScl/view?usp=drive_link',
    linkLabel: 'View diagnostic file',
  },
];

const WORK_PHOTOS = [
  {
    src: workTeam,
    alt: 'A professional team gathered together indoors',
    label: 'Collaboration',
    detail: 'Learning, leading, and building stronger laboratory systems together.',
  },
  {
    src: workTeamSteps,
    alt: 'Chinonyerem standing with colleagues outside a workplace',
    label: 'Team practice',
    detail: 'Growing through shared responsibility, mentorship, and trusted professional relationships.',
  },
  {
    src: workConference,
    alt: 'Chinonyerem attending a medical conference',
    label: 'Continued learning',
    detail: 'Staying close to the conversations shaping health and laboratory science.',
  },
  {
    src: workOutreach,
    alt: 'Chinonyerem taking part in a diabetes awareness outreach',
    label: 'Public health',
    detail: 'Carrying scientific knowledge beyond the laboratory and into communities.',
  },
];

export default function Work() {
  return (
    <Section id="work" eyebrow="Bench to Boardroom" title="Professional Work" dark>
      <div className="work-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(220px, 0.72fr) minmax(0, 1.7fr)', gap: '1.6rem', alignItems: 'start' }}>
        <motion.aside
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'relative',
            minHeight: '470px',
            overflow: 'hidden',
            borderTop: '2px solid var(--coral)',
            background: 'var(--navy-deep)',
          }}
          className="work-profile"
        >
          <img
            src={workProfile}
            alt="Portrait of Chinonyerem Precious Usuwa"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              filter: 'saturate(0.82) contrast(1.04)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(8,25,24,0.05) 25%, rgba(8,25,24,0.92) 100%)',
            }}
          />
          <p
            className="mono-label"
            style={{
              position: 'absolute',
              top: '1.1rem',
              left: '1.1rem',
              margin: 0,
              color: 'var(--parchment)',
              textShadow: '0 1px 12px rgba(0,0,0,0.55)',
            }}
          >
            Profile / 01
          </p>
          <HexMotif
            size={78}
            stroke="var(--coral)"
            style={{ position: 'absolute', top: '0.75rem', right: '0.8rem', opacity: 0.75 }}
          />
          <div style={{ position: 'absolute', right: '1.1rem', bottom: '1.1rem', left: '1.1rem' }}>
            <p className="mono-label" style={{ marginBottom: '0.55rem', color: 'var(--coral)' }}>
              Bench to boardroom
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.1 }}>
              Chinonyerem<br />Precious Usuwa
            </h3>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.5, opacity: 0.78, marginTop: '0.8rem', maxWidth: '230px' }}>
              Building trust in the systems behind better laboratory work.
            </p>
          </div>
        </motion.aside>

        <div className="work-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.6rem' }}>
          {ITEMS.map((it, i) => (
            <motion.div
              className="work-card"
              key={it.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                padding: '1.6rem',
                borderTop: '2px solid var(--coral)',
                background: it.featured ? 'rgba(235,115,91,0.12)' : 'rgba(246,241,231,0.04)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', gap: '1rem' }}>
                <p className="mono-label" style={{ marginBottom: '0.7rem' }}>{it.tag}</p>
                {it.featured && <HexMotif size={34} stroke="var(--coral)" filled />}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                {it.title}
              </h3>
              <p style={{ fontSize: '0.82rem', opacity: 0.6, marginBottom: '0.8rem' }}>{it.org}</p>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.82 }}>{it.body}</p>
              {it.link && (
                <a
                  href={it.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    marginTop: '1.2rem',
                    padding: '0.65rem 0.85rem',
                    border: '1px solid var(--coral)',
                    color: 'var(--parchment)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.08em',
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                  }}
                >
                  {it.linkLabel} <span aria-hidden="true">↗</span>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '1.6rem' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <p className="mono-label" style={{ margin: 0, color: 'var(--coral)' }}>Field moments</p>
          <p style={{ margin: 0, fontSize: '0.82rem', opacity: 0.58 }}>A practice grounded in people</p>
        </div>
        <div className="work-photo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {WORK_PHOTOS.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ margin: 0 }}
            >
              <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', border: '1px solid rgba(246,241,231,0.14)', background: 'var(--navy-deep)' }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    filter: 'saturate(0.84) contrast(1.04)',
                    transition: 'transform 0.5s ease',
                  }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,25,24,0) 42%, rgba(8,25,24,0.84) 100%)' }} />
                <p className="mono-label" style={{ position: 'absolute', right: '0.8rem', bottom: '0.7rem', left: '0.8rem', margin: 0, color: 'var(--parchment)' }}>
                  {photo.label}
                </p>
              </div>
              <figcaption style={{ paddingTop: '0.7rem', fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.72 }}>
                {photo.detail}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
