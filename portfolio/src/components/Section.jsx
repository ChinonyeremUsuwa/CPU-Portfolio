import { motion } from 'framer-motion';

export default function Section({ id, eyebrow, title, children, dark = false }) {
  return (
    <section
      id={id}
      className="content-section"
      style={{
        padding: '6.5rem 6vw',
        background: dark ? 'var(--navy)' : 'var(--parchment)',
        color: dark ? 'var(--parchment)' : 'var(--ink)',
      }}
    >
      <div className="section-inner" style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          {eyebrow && <p className="mono-label" style={{ marginBottom: '0.7rem' }}>{eyebrow}</p>}
          {title && (
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)',
                letterSpacing: '-0.01em',
              }}
            >
              {title}
            </h2>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
