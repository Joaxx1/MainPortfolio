import { GitHubIcon, MailIcon } from './Icons'

const links = [
  { label: 'GitHub', href: 'https://github.com/Joaxx1', Icon: GitHubIcon, external: true },
  { label: 'Email', href: 'mailto:joaxjuanico026@gmail.com', Icon: MailIcon },
]

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 1,
      borderTop: '1px solid rgba(255,255,255,0.07)',
      padding: '1.75rem 1.5rem',
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
          © {new Date().getFullYear()} Joaquin Juanico
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          {links.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="text-white/65 transition-colors duration-200 hover:bg-white/5 hover:text-white"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: 10,
              }}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
