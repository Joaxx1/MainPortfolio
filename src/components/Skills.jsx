import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

const skills = [
  { name: 'React',       color: '#61DAFB', category: 'Frontend'  },
  { name: 'Node.js',     color: '#68A063', category: 'Backend'   },
  { name: 'JavaScript',  color: '#F7DF1E', category: 'Language'  },
  { name: 'TypeScript',  color: '#3178C6', category: 'Language'  },
  { name: 'CSS',         color: '#38B6FF', category: 'Styling'   },
  { name: 'Python',      color: '#3776AB', category: 'Language'  },
  { name: 'Supabase',    color: '#3ECF8E', category: 'Database'  },
  { name: 'MongoDB',     color: '#47A248', category: 'Database'  },
  { name: 'PostgreSQL',  color: '#336791', category: 'Database'  },
  { name: 'Tailwind',    color: '#38B2AC', category: 'Styling'   },
  { name: 'Next.js',     color: '#ffffff', category: 'Frontend'  },
  { name: 'Git',         color: '#F05032', category: 'Tooling'   },
]

const categoryColors = {
  Frontend: 'rgba(56,182,255,0.12)',
  Backend:  'rgba(104,160,99,0.15)',
  Language: 'rgba(247,223,30,0.10)',
  Styling:  'rgba(56,178,172,0.12)',
  Database: 'rgba(62,207,142,0.12)',
  Tooling:  'rgba(240,80,50,0.12)',
}

function SkillChip({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 6) * 0.06 + Math.floor(index / 6) * 0.1,
      }}
      whileHover={{
        y: -5,
        scale: 1.06,
        boxShadow: `0 8px 30px ${skill.color}30, 0 0 0 1px ${skill.color}40`,
      }}

      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        padding: '0.65rem 1.1rem',
        borderRadius: 50,
        background: 'rgba(6, 11, 26, 0.7)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        cursor: 'default',
        userSelect: 'none',
      }}
    >
      <span style={{
        width: 8,
        height: 8,
        borderRadius: '50%',
        backgroundColor: skill.color,
        flexShrink: 0,
        boxShadow: `0 0 6px ${skill.color}80`,
      }} />
      <span style={{
        fontSize: '0.875rem',
        fontWeight: 500,
        color: '#e2e8f0',
        whiteSpace: 'nowrap',
      }}>
        {skill.name}
      </span>
      <span style={{
        fontSize: '0.65rem',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding: '2px 7px',
        borderRadius: 50,
        background: categoryColors[skill.category] ?? 'rgba(255,255,255,0.08)',
        color: 'rgba(255,255,255,0.62)',
      }}>
        {skill.category}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        padding: '4rem 1.5rem 5rem',
        overflow: 'hidden',
      }}
    >

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <SectionHeader eyebrow="Technologies" title="Languages & Tools" from="right">
          The stack I reach for to build fast, scalable, and maintainable products.
        </SectionHeader>

        {/* Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {skills.map((skill, i) => (
            <SkillChip key={skill.name} skill={skill} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
