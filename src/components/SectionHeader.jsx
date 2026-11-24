import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

// The in-view trigger lives on the wrapper. The heading slides up inside an
// overflow-hidden mask, so it can't be the element that's observed — while it's
// shifted down it is clipped and never counts as "in view".
export default function SectionHeader({ eyebrow, title, children, from = 'left' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      style={{ marginBottom: '3rem' }}
    >
      <motion.p
        variants={{
          hidden: { opacity: 0, x: from === 'left' ? -30 : 30 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
        }}
        style={{
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#00d4ff',
          marginBottom: '1rem',
          fontWeight: 500,
        }}
      >
        {eyebrow}
      </motion.p>

      <div style={{ overflow: 'hidden', paddingBottom: '0.12em', marginBottom: '0.75rem' }}>
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: '100%' },
            visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease, delay: 0.08 } },
          }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            color: '#ffffff',
          }}
        >
          {title}
        </motion.h2>
      </div>

      {children && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: 0.18 } },
          }}
          style={{
            fontSize: '1rem',
            color: '#c8d3e0',
            maxWidth: 520,
            lineHeight: 1.7,
          }}
        >
          {children}
        </motion.p>
      )}
    </motion.div>
  )
}
