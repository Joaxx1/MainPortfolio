import { useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import FloatingCard, { CARD_WIDTH, CARD_HEIGHT } from './FloatingCard'
import ProjectModal from './ProjectModal'
import { ArrowUpRightIcon } from './Icons'

const ease = [0.16, 1, 0.3, 1]
const CURSOR_GAP = 20
const EDGE = 16
const NAV_CLEARANCE = 88

// Hover previews only make sense with a real mouse; touch users get the modal instead.
const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

function ProjectRow({ project, index, onHoverStart, onHoverEnd, onPointerMove, onOpen }) {
  const [active, setActive] = useState(false)

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease, delay: index * 0.08 }}
      style={{ listStyle: 'none' }}
    >
      {/* Divider line — animates scaleX in */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease, delay: index * 0.08 }}
        style={{ height: 1, background: 'rgba(255,255,255,0.08)', transformOrigin: 'left' }}
      />

      <button
        type="button"
        onClick={() => onOpen(project)}
        onMouseEnter={(e) => { setActive(true); onHoverStart(project, e) }}
        onMouseLeave={() => { setActive(false); onHoverEnd() }}
        onMouseMove={onPointerMove}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        aria-label={`${project.title} — ${project.category}, ${project.year}. View details`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(0.75rem, 3vw, 2rem)',
          width: '100%',
          padding: '1.6rem 0',
          background: 'none',
          border: 'none',
          color: 'inherit',
          font: 'inherit',
          textAlign: 'left',
          cursor: 'pointer',
        }}
      >
        {/* Index */}
        <span style={{
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          fontSize: 13,
          fontWeight: 500,
          color: active ? 'rgba(56,182,255,0.9)' : 'rgba(255,255,255,0.5)',
          minWidth: 28,
          transition: 'color 0.25s ease',
          userSelect: 'none',
        }}>
          {project.id}
        </span>

        {/* Title */}
        <motion.span
          animate={{ x: active ? 12 : 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: active ? '#ffffff' : 'rgba(255,255,255,0.85)',
            transition: 'color 0.25s ease',
            flex: 1,
            minWidth: 0,
            display: 'block',
            lineHeight: 1.05,
          }}
        >
          {project.title}
        </motion.span>

        {/* Category + year */}
        <span style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 4,
          opacity: active ? 1 : 0.65,
          transition: 'opacity 0.25s ease',
        }}>
          <span style={{
            fontSize: 12,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#38b6ff',
            whiteSpace: 'nowrap',
          }}>
            {project.category}
          </span>
          <span style={{
            fontSize: 12,
            color: 'rgba(255,255,255,0.7)',
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          }}>
            {project.year}
          </span>
        </span>

        {/* Affordance arrow */}
        <span style={{
          display: 'flex',
          color: active ? '#38b6ff' : 'rgba(255,255,255,0.4)',
          transform: active ? 'translate(2px, -2px)' : 'none',
          transition: 'color 0.25s ease, transform 0.25s ease',
        }}>
          <ArrowUpRightIcon size={20} />
        </span>
      </button>
    </motion.li>
  )
}

export default function ProjectList({ projects }) {
  const [hoveredProject, setHoveredProject] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [hoverEnabled] = useState(canHover)

  const rawX = useMotionValue(-1000)
  const rawY = useMotionValue(-1000)
  const springX = useSpring(rawX, { stiffness: 150, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 150, damping: 20 })

  // Warm the cache so the first hover doesn't flash an empty card.
  useEffect(() => {
    if (!hoverEnabled) return
    projects.forEach(p => { if (p.preview) new Image().src = p.preview })
  }, [projects, hoverEnabled])

  // Float the card above the cursor (below it when there's no room under the nav),
  // so it never sits on top of the row being hovered. Flip left near the right edge.
  const placeCard = useCallback((e) => {
    const fitsRight = e.clientX + CURSOR_GAP + CARD_WIDTH + EDGE <= window.innerWidth
    rawX.set(fitsRight ? e.clientX + CURSOR_GAP : e.clientX - CURSOR_GAP - CARD_WIDTH)
    const above = e.clientY - CURSOR_GAP - CARD_HEIGHT
    rawY.set(above >= NAV_CLEARANCE ? above : e.clientY + CURSOR_GAP * 2)
  }, [rawX, rawY])

  const handleHoverStart = useCallback((project, e) => {
    if (!hoverEnabled) return
    // Jump straight to the cursor instead of springing in from the last spot.
    placeCard(e)
    springX.jump(rawX.get())
    springY.jump(rawY.get())
    setHoveredProject(project)
  }, [hoverEnabled, placeCard, springX, springY, rawX, rawY])

  const handleHoverEnd = useCallback(() => setHoveredProject(null), [])
  const handlePointerMove = useCallback((e) => { if (hoverEnabled) placeCard(e) }, [hoverEnabled, placeCard])
  const handleClose = useCallback(() => setSelectedProject(null), [])

  // Portaled to <body>: section wrappers create stacking contexts (z-index: 1),
  // which would otherwise let later sections and the nav paint over these overlays.
  const overlays = (
    <>
      {/* Floating cursor card */}
      {hoverEnabled && (
        <motion.div
          aria-hidden="true"
          style={{
            x: springX,
            y: springY,
            position: 'fixed',
            top: 0,
            left: 0,
            pointerEvents: 'none',
            zIndex: 60,
          }}
        >
          <AnimatePresence mode="wait">
            {hoveredProject && !selectedProject && (
              <FloatingCard key={hoveredProject.id} project={hoveredProject} />
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={handleClose} />
        )}
      </AnimatePresence>
    </>
  )

  return (
    <>
      {createPortal(overlays, document.body)}

      <ul style={{ padding: 0, margin: 0 }}>
        {projects.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={index}
            onHoverStart={handleHoverStart}
            onHoverEnd={handleHoverEnd}
            onPointerMove={handlePointerMove}
            onOpen={setSelectedProject}
          />
        ))}
      </ul>
      {/* Bottom divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease, delay: projects.length * 0.08 }}
        style={{ height: 1, background: 'rgba(255,255,255,0.08)', transformOrigin: 'left' }}
      />
    </>
  )
}
