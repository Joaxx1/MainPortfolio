import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectList from '../components/ProjectList'

export default function Projects() {
  return (
    <div style={{ minHeight: '100vh', padding: 'clamp(7rem, 15vw, 10rem) 1.5rem 6rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3.5rem' }}
        >
          <p style={{
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#00d4ff',
            fontWeight: 500,
            marginBottom: '1rem',
          }}>
            Selected Work
          </p>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: '#ffffff',
            marginBottom: '1rem',
          }}>
            Projects
          </h1>
          <p style={{
            fontSize: '1rem',
            color: '#c8d3e0',
            maxWidth: 480,
            lineHeight: 1.7,
          }}>
            A curated selection of things I've built — open any project for the details and stack.
          </p>
        </motion.div>

        <ProjectList projects={projects} />

      </div>
    </div>
  )
}
