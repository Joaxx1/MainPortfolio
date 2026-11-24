import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CopyIcon, CheckIcon, ArrowUpRightIcon, GitHubIcon, FacebookIcon } from '../components/Icons'

const EMAIL = 'joaxjuanico026@gmail.com'

const socials = [
  {
    label: 'GitHub',
    handle: '@Joaxx1',
    href: 'https://github.com/Joaxx1',
    Icon: GitHubIcon,
  },
  {
    label: 'Facebook',
    handle: 'joaquin.juanico',
    href: 'https://www.facebook.com/joaquin.juanico.2025',
    Icon: FacebookIcon,
  },
]

const ease = [0.16, 1, 0.3, 1]

const labelStyle = {
  fontSize: 12,
  color: 'rgba(255,255,255,0.62)',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  marginBottom: 12,
  fontFamily: "'Space Grotesk', sans-serif",
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable (e.g. insecure context) — fall back to the mail client.
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <div style={{ minHeight: '100vh', padding: 'clamp(7rem, 15vw, 10rem) 1.5rem 6rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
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
            Get In Touch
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
            Let's build something
            <br />
            <span style={{ color: '#38b6ff' }}>together.</span>
          </h1>
          <p style={{
            fontSize: '1rem',
            color: '#c8d3e0',
            maxWidth: 460,
            lineHeight: 1.7,
          }}>
            Open to freelance projects, full-time roles, and interesting collaborations.
            Drop me a line and I'll get back within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">

          {/* Reach out directly */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div>
              <p style={labelStyle}>Reach out directly</p>
              <motion.button
                type="button"
                onClick={copyEmail}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                aria-label={copied ? 'Email address copied' : `Copy email address ${EMAIL}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '1rem 1.25rem',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'flex', flexShrink: 0, width: 16 }}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'check' : 'copy'}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      style={{ display: 'flex', color: copied ? '#38b6ff' : 'rgba(255,255,255,0.65)' }}
                    >
                      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{EMAIL}</span>
                <span
                  className="hidden sm:inline"
                  style={{
                    fontSize: 11,
                    color: copied ? '#38b6ff' : 'rgba(255,255,255,0.6)',
                    fontFamily: "'Space Grotesk', sans-serif",
                    letterSpacing: '0.08em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {copied ? 'Copied!' : 'Click to copy'}
                </span>
              </motion.button>
            </div>

            {/* Availability note */}
            <div style={{
              padding: '1rem 1.25rem',
              borderRadius: 12,
              background: 'rgba(56,182,255,0.05)',
              border: '1px solid rgba(56,182,255,0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <span style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#38b6ff',
                boxShadow: '0 0 8px #38b6ff',
                flexShrink: 0,
                animation: 'pulse-glow 2.4s infinite',
              }} />
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.5 }}>
                <strong style={{ color: '#38b6ff' }}>Available</strong> for new projects.
              </p>
            </div>
          </motion.div>

          {/* Find me on */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.18 }}
          >
            <p style={labelStyle}>Find me on</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {socials.map(({ label, handle, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '0.9rem 1.1rem',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    textDecoration: 'none',
                    color: 'rgba(255,255,255,0.9)',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(56,182,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(56,182,255,0.18)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
                >
                  <span style={{ display: 'flex', color: 'rgba(255,255,255,0.7)', flexShrink: 0 }}>
                    <Icon size={18} />
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#ffffff', fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.3 }}>
                      {label}
                    </span>
                    <span style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}>
                      {handle}
                    </span>
                  </span>
                  <span style={{ marginLeft: 'auto', display: 'flex', color: 'rgba(255,255,255,0.5)' }}>
                    <ArrowUpRightIcon size={16} />
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  )
}
