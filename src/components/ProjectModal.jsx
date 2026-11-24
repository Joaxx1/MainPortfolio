import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { CloseIcon } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const titleId = `project-${project.id}-title`

  // Escape to close, lock page scroll, move focus in — and give it back on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(6,11,26,0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(1rem, 4vw, 2rem)',
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          '--pad': 'clamp(1.5rem, 5vw, 2.5rem)',
          width: '100%',
          maxWidth: 600,
          maxHeight: 'calc(100svh - 2rem)',
          overflowY: 'auto',
          background: 'rgba(10,18,38,0.97)',
          border: `1px solid ${project.accent}44`,
          borderRadius: 20,
          padding: 'var(--pad)',
          boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px ${project.accent}22`,
          position: 'relative',
        }}
      >
        {/* Accent top bar */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 2,
          zIndex: 1,
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }} />

        {/* Full preview image */}
        {project.preview && (
          <div style={{
            margin: 'calc(var(--pad) * -1) calc(var(--pad) * -1) 2rem',
            height: 'clamp(180px, 42vw, 280px)',
            overflow: 'hidden',
            borderRadius: '20px 20px 0 0',
            position: 'relative',
          }}>
            <img
              src={project.preview}
              alt={`Screenshot of ${project.title}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top',
                display: 'block',
              }}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(10,18,38,0.97) 100%)',
            }} />
          </div>
        )}

        {/* Close */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            zIndex: 2,
            background: 'rgba(6,11,26,0.7)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 10,
            color: 'rgba(255,255,255,0.85)',
            width: 40,
            height: 40,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CloseIcon size={18} />
        </button>

        {/* Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{
            fontSize: 11,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: project.accent,
            display: 'block',
            marginBottom: 10,
          }}>
            {project.category} · {project.year}
          </span>
          <h2
            id={titleId}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.1,
            }}
          >
            {project.title}
          </h2>
        </div>

        {/* Description */}
        <p style={{
          fontSize: '0.95rem',
          color: '#c8d3e0',
          lineHeight: 1.7,
          marginBottom: '1.75rem',
        }}>
          {project.description}
        </p>

        {/* Stack */}
        <div style={{ marginBottom: '2rem' }}>
          <span style={{
            fontSize: 11,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.6)',
            display: 'block',
            marginBottom: 10,
          }}>
            Stack
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {project.stack.map(tech => (
              <span
                key={tech}
                style={{
                  padding: '5px 12px',
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: 12.5,
                  color: 'rgba(255,255,255,0.88)',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Status badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '5px 12px',
          borderRadius: 999,
          background: `${project.accent}18`,
          border: `1px solid ${project.accent}40`,
        }}>
          <span style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: project.accent,
            boxShadow: `0 0 6px ${project.accent}`,
          }} />
          <span style={{
            fontSize: 12,
            fontWeight: 600,
            color: project.accent,
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            {project.status}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}
