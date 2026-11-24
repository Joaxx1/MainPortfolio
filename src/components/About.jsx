import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { MonitorIcon, ServerIcon, LayersIcon } from './Icons'

const cards = [
  {
    Icon: MonitorIcon,
    title: 'Frontend',
    description: 'Crafting fast, responsive interfaces with React, Tailwind, and fluid animations that feel native.',
  },
  {
    Icon: ServerIcon,
    title: 'Backend',
    description: 'Building reliable APIs and services with Node.js, Python, and modern database solutions.',
  },
  {
    Icon: LayersIcon,
    title: 'Full Stack',
    description: 'Shipping complete products end-to-end — from database schema to deployment and everything between.',
  },
]

function TiltCard({ card, index }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e) => {
    if (reduceMotion) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set((e.clientX - rect.left) / rect.width - 0.5)
    rawY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const { Icon } = card

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.14 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
        transformStyle: 'preserve-3d',
        flex: '1 1 280px',
        background: 'rgba(6, 11, 26, 0.65)',
        border: '1px solid rgba(56,182,255,0.12)',
        borderRadius: 20,
        padding: '2rem',
        backdropFilter: 'blur(12px)',
      }}
      whileHover={{
        boxShadow: '0 16px 48px rgba(0,212,255,0.1), 0 0 0 1px rgba(56,182,255,0.22)',
        borderColor: 'rgba(56,182,255,0.25)',
      }}
    >
      <div style={{
        width: 48,
        height: 48,
        borderRadius: 14,
        background: 'linear-gradient(135deg, rgba(14,77,146,0.4), rgba(0,212,255,0.2))',
        border: '1px solid rgba(56,182,255,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.25rem',
        color: '#38b6ff',
      }}>
        <Icon size={22} />
      </div>
      <h3 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: '1.2rem',
        fontWeight: 600,
        marginBottom: '0.6rem',
        color: '#ffffff',
      }}>
        {card.title}
      </h3>
      <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#c8d3e0' }}>
        {card.description}
      </p>
    </motion.div>
  )
}

export default function About() {
  return (
    <section
      id="about"
      style={{
        position: 'relative',
        padding: '5rem 1.5rem 4rem',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <SectionHeader
          eyebrow="What I Do"
          title={<>Building digital experiences<br /><span style={{ color: '#38b6ff' }}>that matter</span></>}
        >
          I'm a full stack developer who cares about the craft —
          clean code, thoughtful UX, and products that are actually a pleasure to use.
        </SectionHeader>

        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          {cards.map((card, i) => (
            <TiltCard key={card.title} card={card} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
