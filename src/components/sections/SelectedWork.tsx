import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Globe,
  Shield,
} from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import DecryptedText from '@/components/reactbits/DecryptedText'
import GlareHover from '@/components/reactbits/GlareHover'
import ShinyText from '@/components/reactbits/ShinyText'
import StarBorder from '@/components/reactbits/StarBorder'
import TiltedCard from '@/components/reactbits/TiltedCard'
import UnderlineSweepText from '@/components/reactbits/UnderlineSweepText'
import { brandAssets } from '@/data/personal'
import { projects } from '@/data/projects'
import type { Project } from '@/types/portfolio'

export default function SelectedWork() {
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)
  const [maxTranslate, setMaxTranslate] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const fallbackTrackRef = useRef<HTMLDivElement>(null)

  const { flagship, corpoVpn, smartCart, archiveProjects, archivePairs } =
    useMemo(() => {
      const f = projects.find((p) => p.id === 'alkhalil-scales')!
      const c = projects.find((p) => p.id === 'corpo-vpn')!
      const s = projects.find((p) => p.id === 'smart-cart')!
      const rest = projects.filter(
        (p) => !['alkhalil-scales', 'corpo-vpn', 'smart-cart'].includes(p.id)
      )
      const pairs: Array<[Project, Project | undefined]> = []
      for (let i = 0; i < rest.length; i += 2) {
        pairs.push([rest[i], rest[i + 1]])
      }
      return {
        flagship: f,
        corpoVpn: c,
        smartCart: s,
        archiveProjects: rest,
        archivePairs: pairs,
      }
    }, [])

  // Detect phone viewport (< 640px) so each project gets its own full unclipped plate on mobile
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const totalPlates = isMobile ? 3 + archiveProjects.length : 3 + archivePairs.length

  // Vertical scrolling drives horizontal movement on both mobile and desktop (respecting reduced motion)
  const useStickyHorizontal = !prefersReducedMotion

  // Measure horizontal track width dynamically
  useEffect(() => {
    if (!useStickyHorizontal) return
    const measure = () => {
      const vp = viewportRef.current
      const track = trackRef.current
      if (!vp || !track) return
      const overflow = Math.max(0, track.scrollWidth - vp.clientWidth)
      setMaxTranslate(overflow)
    }

    measure()
    const ro = new ResizeObserver(measure)
    if (viewportRef.current) ro.observe(viewportRef.current)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [useStickyHorizontal, isMobile])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Direct transform on mobile (zero spring lag on touch momentum), smooth spring on desktop
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  })
  const activeProgress = isMobile ? scrollYProgress : smoothProgress

  const x = useTransform(activeProgress, [0, 1], [0, -maxTranslate])
  const progressWidth = useTransform(activeProgress, [0, 1], ['6%', '100%'])

  // Track active plate index for counter display
  useEffect(() => {
    if (!useStickyHorizontal) return
    return scrollYProgress.on('change', (v) => {
      const next = Math.min(
        totalPlates - 1,
        Math.max(0, Math.round(v * (totalPlates - 1)))
      )
      setActiveIndex(next)
    })
  }, [scrollYProgress, useStickyHorizontal, totalPlates])

  // Navigate to a specific plate
  const scrollToPlate = useCallback(
    (targetIdx: number) => {
      const clamped = Math.min(totalPlates - 1, Math.max(0, targetIdx))
      setActiveIndex(clamped)

      if (useStickyHorizontal && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const sectionTop = window.scrollY + rect.top
        const scrollableHeight =
          sectionRef.current.offsetHeight - window.innerHeight
        const targetY =
          sectionTop + (clamped / (totalPlates - 1)) * scrollableHeight
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      } else if (fallbackTrackRef.current) {
        const children = fallbackTrackRef.current.children
        const targetEl = children[clamped] as HTMLElement | undefined
        targetEl?.scrollIntoView({
          behavior: 'smooth',
          inline: 'start',
          block: 'nearest',
        })
      }
    },
    [useStickyHorizontal, totalPlates]
  )

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollToPlate(activeIndex + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollToPlate(activeIndex - 1)
    }
  }

  const plates = (
    <>
      {/* PLATE 01 — FLAGSHIP: AL KHALIL SCALES */}
      <article className="snap-start shrink-0 w-[92vw] sm:w-[86vw] lg:w-[82vw] max-w-[1160px] border border-[#EDBB00]/35 bg-gradient-to-br from-[#0C152B] via-[#091020] to-[#170C1B] p-4 sm:p-8 lg:p-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 hidden h-72 w-72 rounded-full bg-[#004D98]/20 blur-3xl sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 hidden h-64 w-64 rounded-full bg-[#A50044]/20 blur-3xl sm:block"
        />

        {/* Plate top bar */}
        <div className="relative z-10 mb-3 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#EDBB00]/25 pb-2.5 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#EDBB00]">
              01 / FLAGSHIP PRODUCTION
            </span>
            <span className="hidden h-[1px] w-8 bg-[#EDBB00]/50 sm:inline-block" />
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA8C2]">
              {flagship.category}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-[#EDBB00]/40 bg-[#EDBB00]/10 px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F7D34A]">
            <Award className="h-3 w-3" />
            First Freelance Launch
          </span>
        </div>

        <div className="relative z-10 grid gap-4 sm:gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Flagship visual preview */}
          <div className="lg:col-span-7">
            <TiltedCard maxRotate={4} scaleOnHover={1.01}>
              <div className="overflow-hidden border border-white/15 bg-[#060A14]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0C1324] px-3 py-1.5 sm:px-4 sm:py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#A50044]" />
                    <span className="h-2 w-2 rounded-full bg-[#EDBB00]" />
                    <span className="h-2 w-2 rounded-full bg-[#2E86DE]" />
                  </div>
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-[#B8C4DC] transition-colors hover:text-[#EDBB00]"
                  >
                    <Globe className="h-3 w-3 text-[#2E86DE]" />
                    <span>alkhalil-scales.com</span>
                  </a>
                  <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-400">
                    Live
                  </span>
                </div>

                <GlareHover
                  glareColor="#EDBB00"
                  glareOpacity={0.24}
                  duration={750}
                  className="relative aspect-[16/9.5] bg-[#060A14]"
                >
                  <img
                    src={flagship.image}
                    alt={`${flagship.name} — ${flagship.subtitle}`}
                    decoding="async"
                    className="h-[109%] w-full -mt-[5.2%] object-cover object-top"
                  />
                </GlareHover>
              </div>
            </TiltedCard>
          </div>

          {/* Flagship editorial notes */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-white sm:text-4xl">
              <DecryptedText
                text={flagship.name}
                speed={32}
                animateOn="hover"
                className="transition-colors hover:text-[#F7D34A]"
              />
            </h3>
            <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#EDBB00]">
              {flagship.subtitle}
            </p>
            <p className="mt-2 sm:mt-4 text-xs sm:text-sm leading-relaxed text-[#B8C4DC] line-clamp-3 sm:line-clamp-none">
              {flagship.description}
            </p>

            {flagship.highlights && (
              <ul className="mt-4 hidden space-y-2 border-l border-[#EDBB00]/35 pl-4 sm:block">
                {flagship.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#D5DDF0]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EDBB00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 sm:mt-5 flex flex-wrap gap-1.5">
              {flagship.technologies.slice(0, isMobile ? 5 : 8).map((tech) => (
                <span
                  key={tech}
                  className="border border-[#004D98]/45 bg-[#004D98]/15 px-2 py-0.5 font-mono text-[10px] text-[#C5DCFF]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-4 sm:mt-6">
              <StarBorder
                href={flagship.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                color="#EDBB00"
                speed="5s"
                className="rounded-none"
                innerClassName="rounded-none border-[#EDBB00]/45 bg-gradient-to-r from-[#004D98] via-[#0F244D] to-[#7A0939] px-5 py-2.5 sm:px-6 sm:py-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em]"
              >
                <span>Visit Live Platform</span>
                <ArrowUpRight className="h-4 w-4 text-[#EDBB00]" />
              </StarBorder>
            </div>
          </div>
        </div>
      </article>

      {/* PLATE 02 — SECONDARY FEATURED: CORPO VPN */}
      <article className="snap-start shrink-0 w-[92vw] sm:w-[82vw] lg:w-[70vw] max-w-[980px] border border-[#A50044]/35 bg-[#0A1020] p-4 sm:p-8 lg:p-10 flex flex-col justify-between">
        <div className="mb-3 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 sm:pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#EDBB00]">
              02 / SECURITY ENGINEERING
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA8C2]">
              Graduation Thesis &amp; Desktop Suite
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-[#A50044]/50 bg-[#A50044]/15 px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F48FB1]">
            <Shield className="h-3 w-3" />
            Zero-Trust
          </span>
        </div>

        <div className="grid gap-4 sm:gap-7 lg:grid-cols-12 lg:items-center">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <h3 className="font-display text-2xl font-bold text-white sm:text-4xl">
              <DecryptedText
                text={corpoVpn.name}
                speed={32}
                animateOn="hover"
                className="transition-colors hover:text-[#7EB6FF]"
              />
            </h3>
            <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#7EB6FF]">
              {corpoVpn.subtitle}
            </p>
            <p className="mt-2 sm:mt-4 text-xs sm:text-sm leading-relaxed text-[#B8C4DC] line-clamp-3 sm:line-clamp-none">
              {corpoVpn.description}
            </p>

            {corpoVpn.highlights && (
              <ul className="mt-4 hidden space-y-2 border-l border-[#A50044]/50 pl-4 sm:block">
                {corpoVpn.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-xs leading-relaxed text-[#D5DDF0]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-3 sm:mt-5 flex flex-wrap gap-1.5">
              {corpoVpn.technologies.slice(0, isMobile ? 5 : 8).map((tech) => (
                <span
                  key={tech}
                  className="border border-white/10 bg-[#060A14] px-2 py-0.5 font-mono text-[10px] text-[#D5DDF0]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-4 sm:mt-6">
              <a
                href={corpoVpn.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#EDBB00]/50 bg-[#EDBB00]/10 px-4 py-2 sm:px-5 sm:py-2.5 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#F7D34A] transition-all hover:bg-[#EDBB00] hover:text-[#060A14]"
              >
                <span>Open Live Preview</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <GlareHover
              glareColor="#2E86DE"
              glareOpacity={0.22}
              duration={750}
              className="border border-white/15 bg-[#060A14]"
            >
              <img
                src={corpoVpn.image}
                alt={corpoVpn.name}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </GlareHover>
          </div>
        </div>
      </article>

      {/* PLATE 03 — SMART CART */}
      <article className="snap-start shrink-0 w-[92vw] sm:w-[72vw] lg:w-[52vw] max-w-[720px] border border-[#004D98]/40 bg-[#0B1224] p-4 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="mb-3 sm:mb-5 flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3">
            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#EDBB00]">
              03 / E-COMMERCE
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] text-[#7EB6FF]">
              Next.js · TypeScript
            </span>
          </div>

          <div className="overflow-hidden border border-white/12 bg-[#060A14]">
            <img
              src={smartCart.image}
              alt={smartCart.name}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9.5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="mt-4 sm:mt-6 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              <UnderlineSweepText text={smartCart.name} />
            </h3>
            <a
              href={smartCart.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#EDBB00] hover:text-white"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-[#9CA8C2]">
            {smartCart.description}
          </p>
        </div>

        <div className="mt-4 sm:mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-3 sm:pt-4">
          {smartCart.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-white/10 bg-[#060A14] px-2.5 py-1 font-mono text-[10px] text-[#D5DDF0]"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>

      {/* REMAINING 6 PROJECTS: Individual full plates on mobile (zero clipping!), paired editorial plates on desktop */}
      {isMobile
        ? archiveProjects.map((proj, idx) => {
            const plateNum = String(idx + 4).padStart(2, '0')
            return (
              <article
                key={proj.id}
                className="snap-start shrink-0 w-[92vw] border border-white/14 bg-[#0A1122] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#EDBB00]">
                      {plateNum} / {proj.category.toUpperCase()}
                    </span>
                    <span className="font-mono text-[10px] text-[#7EB6FF]">
                      ARCHIVE
                    </span>
                  </div>

                  <div className="overflow-hidden border border-white/12 bg-[#060A14]">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9.5] w-full object-cover object-top"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {proj.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9CA8C2]">
                    {proj.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/10 bg-[#060A14] px-2 py-0.5 font-mono text-[10px] text-[#D5DDF0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-5">
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F7D34A]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#2E86DE]" />
                      <span>Live Demo</span>
                    </a>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#B8C4DC]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })
        : archivePairs.map(([primary, secondary], pairIdx) => {
            const plateNumber = String(pairIdx + 4).padStart(2, '0')
            const isReversed = pairIdx % 2 === 1

            return (
              <article
                key={primary.id}
                className="snap-start shrink-0 w-[74vw] lg:w-[54vw] max-w-[740px] border border-white/12 bg-[#090F1E] p-7 flex flex-col justify-between"
              >
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#EDBB00]">
                    {plateNumber} / ENGINEERING ARCHIVE
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#647290]">
                    {primary.category}
                    {secondary ? ` · ${secondary.category}` : ''}
                  </span>
                </div>

                <div className="grid flex-1 gap-5 sm:grid-cols-2">
                  {[primary, secondary].filter(Boolean).map((item, itemIdx) => {
                    const proj = item as Project
                    const emphasize = isReversed
                      ? itemIdx === 1
                      : itemIdx === 0

                    return (
                      <div
                        key={proj.id}
                        className={`flex flex-col justify-between border p-4 transition-colors hover:border-[#EDBB00]/45 ${
                          emphasize
                            ? 'border-[#004D98]/40 bg-[#0D162C]'
                            : 'border-white/[0.08] bg-[#060A14]/75'
                        }`}
                      >
                        <div>
                          <div className="overflow-hidden border border-white/10 bg-[#060A14]">
                            <img
                              src={proj.image}
                              alt={proj.name}
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                            />
                          </div>

                          <p className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDBB00]/85">
                            {proj.category}
                          </p>
                          <h3 className="mt-1 font-display text-lg font-bold text-white">
                            {proj.name}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#9CA8C2]">
                            {proj.description}
                          </p>
                        </div>

                        <div className="mt-4 border-t border-white/[0.08] pt-3">
                          <div className="mb-3 flex flex-wrap gap-1">
                            {proj.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-white/10 bg-[#060A14] px-1.5 py-0.5 font-mono text-[10px] text-[#B8C4DC]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-4">
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:text-[#EDBB00]"
                            >
                              <ExternalLink className="h-3 w-3 text-[#2E86DE]" />
                              <span>Live</span>
                            </a>
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#9CA8C2] transition-colors hover:text-white"
                              >
                                <GithubIcon className="h-3 w-3" />
                                <span>Code</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </article>
            )
          })}
    </>
  )

  return (
    <section
      id="selected-work"
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Selected Work and Project Journey"
      className={
        useStickyHorizontal
          ? 'relative h-[540vh] sm:h-[420vh] border-t border-[#EDBB00]/20 bg-[#060A14] focus:outline-none'
          : 'relative border-t border-[#EDBB00]/20 bg-[#060A14] py-20 sm:py-24 focus:outline-none'
      }
    >
      <div
        className={
          useStickyHorizontal
            ? 'sticky top-0 flex h-[100dvh] flex-col justify-between overflow-hidden pb-4 pt-16 sm:pb-6 sm:pt-20 lg:pb-8 lg:pt-24'
            : 'mx-auto w-full max-w-[1480px]'
        }
      >
        {/* Top Editorial Header + Controls */}
        <div className="mx-auto flex w-full max-w-[1480px] flex-wrap items-end justify-between gap-3 sm:gap-6 px-4 sm:px-8 lg:px-14">
          <div>
            <div className="mb-1 sm:mb-3 flex items-center gap-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em]">
              <span className="font-bold text-[#EDBB00]">01</span>
              <span className="h-[1px] w-8 sm:w-10 bg-[#EDBB00]/70" />
              <span className="text-[#9CA8C2]">
                Selected Work / Project Journey
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
              Production launches &amp;{' '}
              <ShinyText text="engineered builds." speed={5.2} />
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 font-mono text-xs text-[#9CA8C2] sm:flex">
              <img
                src={brandAssets.logoTransparent}
                alt=""
                aria-hidden="true"
                className="h-4 w-4 object-contain opacity-80"
              />
              <span>Scroll down to explore</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#EDBB00]">
                {String(activeIndex + 1).padStart(2, '0')}
                <span className="text-[#647290]">
                  {' '}
                  / {String(totalPlates).padStart(2, '0')}
                </span>
              </span>
              <button
                type="button"
                onClick={() => scrollToPlate(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project plate"
                className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#0C1324] text-white transition-colors hover:border-[#EDBB00] hover:text-[#EDBB00] disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToPlate(activeIndex + 1)}
                disabled={activeIndex === totalPlates - 1}
                aria-label="Next project plate"
                className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#0C1324] text-white transition-colors hover:border-[#EDBB00] hover:text-[#EDBB00] disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Track */}
        {useStickyHorizontal ? (
          <div
            ref={viewportRef}
            className="my-auto w-full overflow-hidden py-2 sm:py-5"
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-stretch gap-4 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8 will-change-transform"
            >
              {plates}
            </motion.div>
          </div>
        ) : (
          <div
            ref={fallbackTrackRef}
            onScroll={(e) => {
              const el = e.currentTarget
              const ratio =
                el.scrollWidth > el.clientWidth
                  ? el.scrollLeft / (el.scrollWidth - el.clientWidth)
                  : 0
              setActiveIndex(
                Math.min(
                  totalPlates - 1,
                  Math.max(0, Math.round(ratio * (totalPlates - 1)))
                )
              )
            }}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8"
          >
            {plates}
          </div>
        )}

        {/* Bottom Gold Progress Indicator */}
        <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-8 lg:px-14">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDBB00]">
              Progress
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden bg-white/10">
              {useStickyHorizontal ? (
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-full bg-gradient-to-r from-[#004D98] via-[#EDBB00] to-[#A50044]"
                />
              ) : (
                <div
                  className="h-full bg-gradient-to-r from-[#004D98] via-[#EDBB00] to-[#A50044] transition-all duration-300"
                  style={{
                    width: `${((activeIndex + 1) / totalPlates) * 100}%`,
                  }}
                />
              )}
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              {Array.from({ length: totalPlates }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToPlate(idx)}
                  aria-label={`Jump to project plate ${idx + 1}`}
                  className={`h-1.5 transition-all ${
                    idx === activeIndex
                      ? 'w-6 bg-[#EDBB00]'
                      : 'w-2 bg-white/20 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
