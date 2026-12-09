import { motion } from 'motion/react'
import { Award, BadgeCheck, ExternalLink, ShieldCheck } from 'lucide-react'
import BlurText from '@/components/reactbits/BlurText'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import TiltedCard from '@/components/reactbits/TiltedCard'
import UnderlineSweepText from '@/components/reactbits/UnderlineSweepText'
import { certifications } from '@/data/certifications'

export default function Certifications() {
  const ibmCerts = certifications.filter((c) => c.primary)
  const otherCerts = certifications.filter((c) => !c.primary)

  return (
    <section
      id="certifications"
      className="bg-blaugrana-editorial relative overflow-hidden border-t border-white/10 py-20 sm:py-32"
    >
      {/* Oversized desktop edge numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-8 hidden select-none font-display text-[13rem] font-bold leading-none text-[#EDBB00]/[0.035] xl:block"
      >
        04
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#EDBB00]/20 pb-8">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="font-bold text-[#EDBB00]">04</span>
              <span className="h-[1px] w-10 bg-[#EDBB00]/75" />
              <span className="text-[#9CA8C2]">Verified Credentials</span>
            </div>
            <BlurText
              as="h2"
              text="All certifications, diplomas & verified credentials."
              className="max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#EDBB00]">
            {certifications.length} Verified Credentials
          </span>
        </div>

        {/* Row 1: Primary IBM SkillsBuild Micro-Credentials */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {ibmCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <TiltedCard maxRotate={4} scaleOnHover={1.01}>
                <SpotlightCard
                  spotlightColor={
                    idx === 0
                      ? 'rgba(0, 77, 152, 0.28)'
                      : 'rgba(165, 0, 68, 0.26)'
                  }
                  className="h-full border-[#EDBB00]/35 bg-[#0A1122] p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    {cert.image && (
                      <div className="mx-auto shrink-0 sm:mx-0">
                        <div className="relative border border-[#EDBB00]/35 bg-[#060A14] p-2.5">
                          <img
                            src={cert.image}
                            alt={`${cert.issuer} — ${cert.title}`}
                            loading="lazy"
                            decoding="async"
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

        {/* Row 2: All Additional Diplomas, Certificates & Red Hat Credentials (Visually Displayed) */}
        {otherCerts.length > 0 && (
          <div className="mt-10">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-[#EDBB00]">
              Diplomas, Technical Training &amp; Red Hat Credentials
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {otherCerts.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <SpotlightCard
                    spotlightColor={
                      idx % 2 === 0
                        ? 'rgba(0, 77, 152, 0.24)'
                        : 'rgba(165, 0, 68, 0.22)'
                    }
                    className="flex h-full flex-col justify-between border-white/12 bg-[#0A1122] p-5 sm:p-6"
                  >
                    <div>
                      {/* Visual Certificate Preview OR Red Hat Verified Plaque */}
                      {cert.image ? (
                        <div className="mb-5 overflow-hidden border border-white/15 bg-[#060A14]">
                          <img
                            src={cert.image}
                            alt={`${cert.issuer} — ${cert.title} certificate`}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="mb-5 flex aspect-[16/7] items-center justify-between border border-[#A50044]/40 bg-gradient-to-br from-[#1A0B15] via-[#0B1224] to-[#060A14] px-6 py-5">
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F48FB1]">
                              Official Credly Credential
                            </span>
                            <p className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                              {cert.issuer}
                            </p>
                            {cert.credentialId && (
                              <p className="mt-1 font-mono text-[11px] text-[#EDBB00]">
                                ID: {cert.credentialId.slice(0, 18)}…
                              </p>
                            )}
                          </div>
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#EDBB00]/45 bg-[#060A14]/80 text-[#EDBB00]">
                            <ShieldCheck className="h-7 w-7" />
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7EB6FF]">
                          <Award className="h-3.5 w-3.5 text-[#EDBB00]" />
                          {cert.issuer}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA8C2]">
                          {cert.issuerBadge}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        <UnderlineSweepText text={cert.title} />
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#9CA8C2]">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      {cert.credentialId ? (
                        <span className="font-mono text-[11px] text-[#647290]">
                          ID: {cert.credentialId}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[#647290]">
                          Verified Completion
                        </span>
                      )}

                      {cert.credlyUrl && (
                        <a
                          href={cert.credlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#EDBB00]/50 bg-[#EDBB00]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7D34A] transition-all hover:bg-[#EDBB00] hover:text-[#060A14]"
                        >
                          <span>Verify on Credly</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
