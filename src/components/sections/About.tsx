import { motion } from 'motion/react'
import { Briefcase, GraduationCap } from 'lucide-react'
import BlurText from '@/components/reactbits/BlurText'
import GlareHover from '@/components/reactbits/GlareHover'
import SlotHoverText from '@/components/reactbits/SlotHoverText'
import UnderlineSweepText from '@/components/reactbits/UnderlineSweepText'
import { personal } from '@/data/personal'

export default function About() {
  return (
    <section
      id="about"
      className="bg-blaugrana-editorial relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Oversized desktop edge section numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 hidden select-none font-display text-[13rem] font-bold leading-none text-[#EDBB00]/[0.035] xl:block"
      >
        02
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        {/* Section Eyebrow */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#EDBB00]/20 pb-8">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="font-bold text-[#EDBB00]">02</span>
              <span className="h-[1px] w-10 bg-[#EDBB00]/75" />
              <SlotHoverText
                text="About & Background"
                className="text-[#9CA8C2]"
                hoverClassName="text-[#EDBB00]"
              />
            </div>
            <BlurText
              as="h2"
              text="Built on engineering discipline, shipped for real businesses."
              className="max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#EDBB00]">
            CS Graduate · Class of 2026
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column (5 cols) — Distinct Art-Directed Graduation Defense Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative p-3">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-[#EDBB00]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#A50044]"
              />

              <GlareHover
                glareColor="#EDBB00"
                glareOpacity={0.22}
                duration={800}
                className="clip-about-portrait relative aspect-[4/5] border border-white/15 bg-[#0C1324]"
              >
                <img
                  src={personal.photos.about}
                  alt={`${personal.name} editorial portrait`}
                  loading="lazy"
                  className="photo-about-editorial h-full w-full scale-[1.55] object-cover object-[51%_46%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A14] via-transparent to-[#004D98]/15 opacity-90"
                />

                <div className="absolute inset-x-4 bottom-4 border-t border-[#EDBB00]/45 pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDBB00]">
                    PLATE 02 · EDITORIAL PROFILE
                  </p>
                  <p className="mt-1 text-xs text-[#D5DDF0]">
                    Future University in Egypt · Computer Science &apos;26
                  </p>
                </div>
              </GlareHover>
            </div>
          </motion.div>

          {/* Right Column (7 cols) — Narrative, Ethos & Experience Ledger */}
          <div className="space-y-10 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl space-y-5 text-base leading-relaxed text-[#C5D0E6] sm:text-lg"
            >
              {personal.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* 3-Column Editorial Pillars */}
            <div className="grid gap-6 border-y border-white/10 py-8 sm:grid-cols-3">
              {personal.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="space-y-2.5"
                >
                  <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#EDBB00]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    <UnderlineSweepText text={pillar.title} />
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9CA8C2]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Education & Internships Ledger */}
            <div>
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-[#EDBB00]">
                Education &amp; Industry Experience
              </p>

              <div className="divide-y divide-white/10 border-t border-white/10">
                {personal.experience.map((item, idx) => (
                  <motion.div
                    key={`${item.organization}-${item.period}`}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs text-[#EDBB00] sm:col-span-4">
                      {item.type === 'Education' ? (
                        <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#2E86DE]" />
                      )}
                      <span>{item.period}</span>
                    </div>

                    <div className="sm:col-span-8">
                      <h4 className="font-display text-base font-bold text-white">
                        {item.role}
                      </h4>
                      <p className="font-mono text-xs text-[#7EB6FF]">
                        {item.organization}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9CA8C2]">
                        {item.summary}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
