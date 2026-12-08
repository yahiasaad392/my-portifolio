import { motion } from 'motion/react'
import { ArrowUpRight, BadgeCheck, ExternalLink } from 'lucide-react'
import BlurText from '@/components/reactbits/BlurText'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import TiltedCard from '@/components/reactbits/TiltedCard'
import UnderlineSweepText from '@/components/reactbits/UnderlineSweepText'
import { certifications } from '@/data/certifications'

export default function Certifications() {
  const ibmCerts = certifications.filter((c) => c.primary)
  const secondaryCerts = certifications.filter((c) => !c.primary)

  return (
    <section
      id="certifications"
      className="bg-blaugrana-editorial relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Oversized desktop edge numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-8 hidden select-none font-display text-[13rem] font-bold leading-none text-[#EDBB00]/[0.035] xl:block"
      >
        04
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[#EDBB00]/20 pb-8">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="font-bold text-[#EDBB00]">04</span>
              <span className="h-[1px] w-10 bg-[#EDBB00]/75" />
              <span className="text-[#9CA8C2]">Verified Credentials</span>
            </div>
            <BlurText
              as="h2"
              text="IBM SkillsBuild micro-credentials & formal training."
              className="max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#EDBB00]">
            Credly Verified
          </span>
        </div>

        {/* Primary Showcase: 2 IBM SkillsBuild Credentials */}
        <div className="grid gap-8 lg:grid-cols-2">
          {ibmCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <TiltedCard maxRotate={4} scaleOnHover={1.01}>
                <SpotlightCard
                  spotlightColor={
                    idx === 0
                      ? 'rgba(0, 77, 152, 0.28)'
                      : 'rgba(165, 0, 68, 0.26)'
                  }
                  className="h-full border-[#EDBB00]/30 bg-[#0A1122] p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    {cert.image && (
                      <div className="mx-auto shrink-0 sm:mx-0">
                        <div className="relative border border-[#EDBB00]/35 bg-[#060A14] p-2.5">
                          <img
                            src={cert.image}
                            alt={`${cert.issuer} — ${cert.title}`}
                            loading="lazy"
                            className="h-32 w-32 object-contain sm:h-36 sm:w-36"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex-1 text-center sm:text-left">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EDBB00]">
                        <BadgeCheck className="h-4 w-4" />
                        {cert.issuer}
                      </span>

                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        <UnderlineSweepText text={cert.title} />
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#9CA8C2]">
                        {cert.description}
                      </p>

                      {cert.credlyUrl && (
                        <div className="mt-5">
                          <a
                            href={cert.credlyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[42px] items-center gap-2 border border-[#EDBB00]/50 bg-[#EDBB00]/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F7D34A] transition-all hover:bg-[#EDBB00] hover:text-[#060A14]"
                          >
                            <span>Verify on Credly</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </motion.div>
          ))}
        </div>

        {/* Secondary Credentials — Clean Archival Index Table */}
        {secondaryCerts.length > 0 && (
          <div className="mt-14">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[#EDBB00]">
              Additional Diplomas &amp; Linux Credentials
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {secondaryCerts.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center"
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7EB6FF] sm:col-span-3">
                    {cert.issuer}
                  </div>
                  <div className="sm:col-span-6">
                    <h4 className="font-display text-base font-bold text-white">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#9CA8C2]">
                      {cert.description}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    {cert.credlyUrl ? (
                      <a
                        href={cert.credlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#EDBB00] transition-colors hover:text-white"
                      >
                        <span>Credly</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[#647290]">
                        {cert.credentialId
                          ? `ID: ${cert.credentialId.slice(0, 14)}…`
                          : cert.issuerBadge}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
