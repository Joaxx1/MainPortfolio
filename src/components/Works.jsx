import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectList from './ProjectList'

export default function Works() {
  return (
    <section
      id="works"
      style={{
        position: 'relative',
        padding: '4rem 1.5rem',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: '2rem',
          }}
        >
          <h2 style={{
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#00d4ff',
            fontWeight: 500,
          }}>
            Curated Works
          </h2>
          <span style={{
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: 'rgba(255,255,255,0.6)',
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          }}>
            {String(projects.length).padStart(2, '0')} Projects
          </span>
        </motion.div>

        <ProjectList projects={projects} />

      </div>
    </section>
  )
}
