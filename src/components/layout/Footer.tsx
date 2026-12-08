import { ArrowUp, Mail } from 'lucide-react'
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from '@/components/icons/BrandIcons'
import { brandAssets, personal } from '@/data/personal'
import { buildWhatsAppUrl } from '@/lib/utils'

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    personal.whatsappNumber,
    personal.whatsappDefaultMessage
  )

  return (
    <footer className="relative bg-[#040710]">
      {/* Full-bleed Gold -> Barcelona Blue -> Burgundy signature rule */}
      <div aria-hidden="true" className="gold-rule h-[2px] w-full" />

      <div className="mx-auto flex w-full max-w-[1480px] flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8 lg:px-14">
        <div className="flex items-center gap-4">
          <img
            src={brandAssets.logoTransparent}
            alt="Yahia Saad YS monogram"
            className="h-11 w-11 object-contain"
          />
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-white">
              {personal.name}
              <span className="text-[#EDBB00]">.</span>
            </p>
            <p className="font-mono text-[11px] text-[#647290]">
              © {new Date().getFullYear()} · Engineered with React, TypeScript
              &amp; Tailwind CSS
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#0C1324] text-[#9CA8C2] transition-colors hover:border-[#25D366] hover:text-[#25D366]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href={personal.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#0C1324] text-[#9CA8C2] transition-colors hover:border-[#1877F2] hover:text-[#1877F2]"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#0C1324] text-[#9CA8C2] transition-colors hover:border-[#EDBB00] hover:text-[#EDBB00]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#0C1324] text-[#9CA8C2] transition-colors hover:border-[#7EB6FF] hover:text-[#7EB6FF]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#0C1324] text-[#9CA8C2] transition-colors hover:border-[#EDBB00] hover:text-[#EDBB00]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-1 inline-flex h-10 items-center gap-1.5 border border-[#EDBB00]/50 bg-[#EDBB00]/10 px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7D34A] transition-colors hover:bg-[#EDBB00] hover:text-[#060A14]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
