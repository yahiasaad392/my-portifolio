import { motion } from 'motion/react'
import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react'
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from '@/components/icons/BrandIcons'
import BlurText from '@/components/reactbits/BlurText'
import Magnet from '@/components/reactbits/Magnet'
import SlotHoverText from '@/components/reactbits/SlotHoverText'
import StarBorder from '@/components/reactbits/StarBorder'
import { brandAssets, personal } from '@/data/personal'
import { buildWhatsAppUrl } from '@/lib/utils'

export default function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    personal.whatsappNumber,
    personal.whatsappDefaultMessage
  )

  const channels = [
    {
      label: 'WhatsApp',
      value: personal.phoneDisplay,
      note: 'Prefilled collaboration inquiry',
      href: whatsappUrl,
      external: true,
      icon: WhatsAppIcon,
      accent: 'text-[#25D366]',
    },
    {
      label: 'Phone',
      value: personal.phoneDisplay,
      note: 'Direct call · Egypt (EET)',
      href: personal.phoneHref,
      external: false,
      icon: Phone,
      accent: 'text-[#2E86DE]',
    },
    {
      label: 'Email',
      value: personal.email,
      note: 'Full-time roles & freelance briefs',
      href: `mailto:${personal.email}`,
      external: false,
      icon: Mail,
      accent: 'text-[#EDBB00]',
    },
    {
      label: 'Facebook',
      value: 'facebook.com/yahia.saad.524',
      note: 'Direct social profile',
      href: personal.facebook,
      external: true,
      icon: FacebookIcon,
      accent: 'text-[#1877F2]',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/yahia-saad',
      note: 'Professional profile & network',
      href: personal.linkedin,
      external: true,
      icon: LinkedinIcon,
      accent: 'text-[#7EB6FF]',
    },
    {
      label: 'GitHub',
      value: 'github.com/yahiasaad392',
      note: 'Repositories & source code',
      href: personal.github,
      external: true,
      icon: GithubIcon,
      accent: 'text-[#F48FB1]',
    },
  ]

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#EDBB00]/30 bg-[#060A14] py-24 sm:py-32"
    >
      {/* Oversized desktop edge numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-8 hidden select-none font-display text-[13rem] font-bold leading-none text-[#EDBB00]/[0.035] xl:block"
      >
        05
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column — Editorial Statement & Primary CTAs */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span className="font-bold text-[#EDBB00]">05</span>
              <span className="h-[1px] w-10 bg-[#EDBB00]/75" />
              <SlotHoverText
                text="Direct Contact"
                className="text-[#9CA8C2]"
                hoverClassName="text-[#EDBB00]"
              />
            </div>

            <BlurText
              as="h2"
              text="Let's engineer something built to last."
              className="font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.75rem]"
            />

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#9CA8C2]">
              Whether you need a bilingual production platform, a reliable
              full-stack engineer for your team, or a security-minded backend
              build — reach out directly on WhatsApp, phone, email, or social.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnet magnetStrength={3.5} maxOffset={12}>
                <StarBorder
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="#EDBB00"
                  speed="5s"
                  className="rounded-none"
                  innerClassName="min-h-[50px] rounded-none border-[#EDBB00]/60 bg-gradient-to-r from-[#004D98] via-[#0F244D] to-[#7A0939] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>Contact Me on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#EDBB00]" />
                </StarBorder>
              </Magnet>

              <a
                href={personal.cvPath}
                download
                className="inline-flex min-h-[50px] items-center gap-2 border border-white/15 bg-[#0C1324] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#D5DDF0] transition-colors hover:border-[#EDBB00] hover:text-[#EDBB00]"
              >
                <Download className="h-4 w-4 text-[#EDBB00]" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Monogram Signature Detail */}
            <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
              <img
                src={brandAssets.logoTransparent}
                alt="YS personal monogram"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-display text-sm font-bold text-white">
                  {personal.name}
                </p>
                <p className="font-mono text-[11px] text-[#9CA8C2]">
                  {personal.location} · Fast response via WhatsApp &amp; Email
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Hairline Direct Channels Ledger */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {channels.map((channel, idx) => {
                const Icon = channel.icon

                return (
                  <motion.a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group flex min-h-[76px] items-center justify-between gap-4 py-4 transition-colors hover:bg-[#0C1324]/70 sm:px-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 bg-[#0C1324] transition-colors group-hover:border-[#EDBB00]/65">
                        <Icon className={`h-4 w-4 ${channel.accent}`} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDBB00]">
                          {channel.label}
                        </p>
                        <p className="truncate font-display text-base font-semibold text-white group-hover:text-[#F7D34A]">
                          {channel.value}
                        </p>
                        <p className="text-xs text-[#647290]">{channel.note}</p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#647290] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#EDBB00]" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
