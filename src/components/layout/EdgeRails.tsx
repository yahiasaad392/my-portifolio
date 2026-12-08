import { useEffect, useState } from 'react'
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from '@/components/icons/BrandIcons'
import { personal } from '@/data/personal'
import { buildWhatsAppUrl } from '@/lib/utils'

const sections = [
  { id: 'hero', index: '00', label: 'Hero' },
  { id: 'selected-work', index: '01', label: 'Work' },
  { id: 'about', index: '02', label: 'About' },
  { id: 'tech-stack', index: '03', label: 'Capabilities' },
  { id: 'certifications', index: '04', label: 'Credentials' },
  { id: 'contact', index: '05', label: 'Contact' },
]

export default function EdgeRails() {
  const [activeId, setActiveId] = useState('hero')
  const whatsappUrl = buildWhatsAppUrl(
    personal.whatsappNumber,
    personal.whatsappDefaultMessage
  )

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Left Desktop Social Edge Rail */}
      <aside
        aria-label="Quick social links"
        className="fixed bottom-8 left-5 z-40 hidden flex-col items-center gap-4 2xl:flex"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="text-[#9CA8C2] transition-colors hover:text-[#25D366]"
        >
          <WhatsAppIcon className="h-4 w-4" />
        </a>
        <a
          href={personal.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="text-[#9CA8C2] transition-colors hover:text-[#1877F2]"
        >
          <FacebookIcon className="h-4 w-4" />
        </a>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-[#9CA8C2] transition-colors hover:text-[#EDBB00]"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-[#9CA8C2] transition-colors hover:text-[#7EB6FF]"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>
        <span
          aria-hidden="true"
          className="mt-1 h-16 w-[1px] bg-gradient-to-b from-[#EDBB00] to-transparent"
        />
      </aside>

      {/* Right Desktop Vertical Section Progress Rail */}
      <aside
        aria-label="Section progress"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 2xl:flex"
      >
        <span
          aria-hidden="true"
          className="mb-2 font-mono text-[9px] uppercase tracking-[0.28em] text-[#647290] [writing-mode:vertical-rl]"
        >
          YAHIA SAAD · 26
        </span>
        {sections.map((section) => {
          const isActive = activeId === section.id
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={`Jump to ${section.label}`}
              title={`${section.index} ${section.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? 'h-6 w-[2px] bg-[#EDBB00]'
                    : 'h-2.5 w-[1px] bg-white/25 group-hover:h-4 group-hover:bg-[#EDBB00]/70'
                }`}
              />
            </a>
          )
        })}
      </aside>
    </>
  )
}
