import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRightIcon } from './Icons'

export default function ContactCTA() {
  return (
    <section style={{ padding: '2rem 1.5rem 6rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: 'clamp(2rem, 5vw, 3.5rem)',
          borderRadius: 24,
          border: '1px solid rgba(56,182,255,0.18)',
          background: 'linear-gradient(135deg, rgba(14,77,146,0.28) 0%, rgba(6,11,26,0.7) 55%, rgba(0,212,255,0.08) 100%)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div>
          <p style={{
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#00d4ff',
            fontWeight: 500,
            marginBottom: '0.9rem',
          }}>
            What's next
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            color: '#ffffff',
            marginBottom: '0.75rem',
          }}>
            Have a project in mind?
          </h2>
          <p style={{ fontSize: '1rem', color: '#c8d3e0', lineHeight: 1.7, maxWidth: 440 }}>
            I'm open to freelance work, full-time roles, and interesting collaborations.
          </p>
        </div>

        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ flexShrink: 0 }}>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '14px 30px',
              borderRadius: 999,
              background: '#ffffff',
              color: '#060b1a',
              fontSize: 15,
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Get in touch
            <ArrowRightIcon size={18} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
