import { motion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from '@/components/icons/BrandIcons'
import Aurora from '@/components/reactbits/Aurora'
import BlurText from '@/components/reactbits/BlurText'
import CipherPortrait from '@/components/reactbits/CipherPortrait'
import DecryptedText from '@/components/reactbits/DecryptedText'
import KineticText from '@/components/reactbits/KineticText'
import Magnet from '@/components/reactbits/Magnet'
import ShinyText from '@/components/reactbits/ShinyText'
import SlotHoverText from '@/components/reactbits/SlotHoverText'
import StarBorder from '@/components/reactbits/StarBorder'
import { brandAssets, personal } from '@/data/personal'
import { buildWhatsAppUrl } from '@/lib/utils'

export default function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    personal.whatsappNumber,
    personal.whatsappDefaultMessage
  )

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#060A14] pb-16 pt-24 sm:pt-28 lg:pb-20"
    >
      {/* Lightweight Blaugrana CSS ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(65% 50% at 15% 18%, rgba(0, 77, 152, 0.22), transparent 65%), radial-gradient(55% 50% at 88% 22%, rgba(165, 0, 68, 0.2), transparent 65%), radial-gradient(40% 30% at 50% 0%, rgba(237, 187, 0, 0.08), transparent 65%)',
        }}
      />

      {/* Restrained Blaugrana WebGL Aurora (desktop only) */}
      <Aurora
        colorStops={['#004D98', '#A50044', '#081C3E']}
        amplitude={0.75}
        blend={0.55}
        speed={0.3}
        className="opacity-45"
      />

      {/* Architectural grid + oversized subtle YS background watermark */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <img
        src={brandAssets.logoTransparent}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 hidden w-[480px] -translate-y-1/2 select-none opacity-[0.045] lg:block"
      />

      {/* Bottom transition vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060A14] to-transparent"
      />

      {/* Main Full-Width Editorial Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        {/* Top editorial metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#EDBB00]/25 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA8C2]"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#EDBB00]" />
            <SlotHoverText
              text={personal.availability}
              className="text-[#F7D34A]"
              hoverClassName="text-white"
            />
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#EDBB00]" />
              {personal.location}
            </span>
            <span className="text-[#647290]">EDITION 2026</span>
          </div>
        </motion.div>

        {/* Asymmetric Magazine Composition */}
        <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left Column — Kinetic Interactive Typography & Primary WhatsApp CTA */}
          <div className="relative z-20 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-[#EDBB00]"
            >
              <span>00</span>
              <span className="h-[1px] w-10 bg-[#EDBB00]/75" />
              <DecryptedText
                text={personal.title}
                speed={30}
                animateOn="hover"
              />
            </motion.p>

            {/* Oversized Display Name with Kinetic Letter Hover + ShinyText */}
            <h1 className="font-display text-[3.6rem] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-[5.2rem] lg:text-[6.8rem] xl:text-[8rem]">
              <motion.span
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <KineticText text={personal.firstName} hoverColor="#EDBB00" />
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block transition-transform duration-300 hover:translate-x-2 lg:pl-16"
              >
                <ShinyText text={personal.lastName} speed={4.5} />
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-6 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              {personal.subtitle}
            </motion.p>

            <BlurText
              as="p"
              animateBy="block"
              delay={0.2}
              text={personal.tagline}
              className="mt-3 max-w-2xl text-base leading-relaxed text-[#C5D0E6] sm:text-lg"
            />

            {/* Primary WhatsApp CTA + Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <Magnet magnetStrength={3.5} maxOffset={12}>
                <StarBorder
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="#EDBB00"
                  speed="4.8s"
                  className="rounded-none"
                  innerClassName="min-h-[50px] rounded-none border-[#EDBB00]/65 bg-gradient-to-r from-[#004D98] via-[#0D2148] to-[#8C083D] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-white shadow-[0_12px_36px_rgba(237,187,0,0.18)] sm:px-7"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>Let&apos;s Talk on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#EDBB00]" />
                </StarBorder>
              </Magnet>

              <a
                href="#selected-work"
                className="inline-flex min-h-[50px] items-center gap-2 border border-[#EDBB00]/45 bg-[#0C1324]/85 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#F7D34A] transition-all hover:border-[#EDBB00] hover:bg-[#EDBB00] hover:text-[#060A14]"
              >
                <span>Selected Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={personal.cvPath}
                download
                className="inline-flex min-h-[48px] items-center gap-2 px-3 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA8C2] transition-colors hover:text-[#EDBB00]"
              >
                <Download className="h-3.5 w-3.5 text-[#EDBB00]" />
                <span>CV</span>
              </a>
            </motion.div>

            {/* Official Social Identity Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 font-mono text-xs text-[#B8C4DC]"
            >
              <a
                href={personal.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#1877F2]"
              >
                <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                <span>Facebook</span>
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#EDBB00]"
              >
                <GithubIcon className="h-4 w-4 text-[#2E86DE]" />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#7EB6FF]"
              >
                <LinkedinIcon className="h-4 w-4 text-[#A50044]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#selected-work"
                className="inline-flex min-h-[36px] items-center gap-2 text-[#F7D34A] transition-colors hover:text-white"
              >
                <span className="h-1.5 w-1.5 bg-[#EDBB00]" />
                <span>Live: alkhalil-scales.com</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column — Gemini Transparent Portrait with Interactive Cipher Code Hover Lens */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <CipherPortrait
              src={personal.photos.hero}
              alt={`${personal.name} — ${personal.title}`}
              lensRadius={108}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
