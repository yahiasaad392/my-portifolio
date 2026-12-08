import { motion } from 'motion/react'
import BlurText from '@/components/reactbits/BlurText'
import LogoLoop from '@/components/reactbits/LogoLoop'
import SlotHoverText from '@/components/reactbits/SlotHoverText'
import UnderlineSweepText from '@/components/reactbits/UnderlineSweepText'
import { capabilityDomains, marqueeTechs } from '@/data/skills'

const disciplineAccent = {
  gold: {
    index: 'text-[#EDBB00]',
    bar: 'bg-[#EDBB00]',
    tag: 'border-[#EDBB00]/45 text-[#F7D34A]',
  },
  blue: {
    index: 'text-[#2E86DE]',
    bar: 'bg-[#004D98]',
    tag: 'border-[#004D98]/60 text-[#9CC5FF]',
  },
  garnet: {
    index: 'text-[#E6558A]',
    bar: 'bg-[#A50044]',
    tag: 'border-[#A50044]/60 text-[#F7A8C4]',
  },
}

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden border-t border-white/10 bg-[#060A14] py-24 sm:py-32"
    >
      {/* Oversized desktop edge numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-8 hidden select-none font-display text-[13rem] font-bold leading-none text-[#EDBB00]/[0.035] xl:block"
      >
        03
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="font-bold text-[#EDBB00]">03</span>
              <span className="h-[1px] w-10 bg-[#EDBB00]/75" />
              <SlotHoverText
                text="Engineering Capabilities"
                className="text-[#9CA8C2]"
                hoverClassName="text-[#EDBB00]"
              />
            </div>
            <BlurText
              as="h2"
              text="Verified tools organized around how I build and ship."
              className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA8C2] lg:col-span-4 lg:justify-self-end">
            Every technology listed below is backed directly by shipped
            production work, university engineering, or verified training.
          </p>
        </div>
      </div>

      {/* Full-bleed edge-to-edge LogoLoop band */}
      <div className="mb-14 w-full border-y border-[#EDBB00]/25 bg-[#090F1E]/75">
        <LogoLoop items={marqueeTechs} durationSeconds={38} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        {/* Architectural Capability Ledger with scroll choreography */}
        <div className="divide-y divide-white/10 border-t border-white/10">
          {capabilityDomains.map((domain, idx) => {
            const accent = disciplineAccent[domain.accent]

            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid gap-6 py-8 transition-colors hover:bg-[#0C1324]/55 lg:grid-cols-12 lg:items-start lg:px-4"
              >
                {/* Index & Discipline */}
                <div className="flex items-center gap-4 lg:col-span-3">
                  <span
                    className={`font-display text-3xl font-bold ${accent.index}`}
                  >
                    {domain.index}
                  </span>
                  <div>
                    <span
                      className={`inline-block border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] ${accent.tag}`}
                    >
                      {domain.discipline}
                    </span>
                    <div
                      aria-hidden="true"
                      className={`mt-2 h-[2px] w-8 transition-all duration-300 group-hover:w-14 ${accent.bar}`}
                    />
                  </div>
                </div>

                {/* Title & Engineering Statement */}
                <div className="lg:col-span-4">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    <UnderlineSweepText text={domain.title} />
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#9CA8C2]">
                    {domain.description}
                  </p>
                </div>

                {/* Structured Capabilities + Production Evidence */}
                <div className="lg:col-span-5">
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {domain.coreTools.map((tool) => (
                      <li
                        key={tool}
                        className="flex items-center gap-2.5 border-l border-white/15 pl-3 font-mono text-xs text-[#E2E8F5] transition-all duration-200 hover:translate-x-1.5 hover:border-[#EDBB00] hover:text-[#F7D34A] group-hover:border-[#EDBB00]/65"
                      >
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-[11px] text-[#647290]">
                    <span className="text-[#EDBB00]/90">Applied in:</span>{' '}
                    {domain.appliedIn}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
