import './Marquee.css'

const techs = [
  'React', 'Next.js', 'JavaScript', 'Node.js', 'NestJS',
  'PostgreSQL', 'MongoDB', 'Supabase', 'Tailwind CSS',
  'WireGuard', 'JWT', 'Electron', 'Linux', 'Git',
  'PowerShell', 'Authentication', 'Zero-Trust Security',
]

export default function Marquee() {
  // Duplicate for seamless loop
  const items = [...techs, ...techs]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((tech, i) => (
          <span key={i} className="marquee__item">
            <span className="marquee__dot" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
