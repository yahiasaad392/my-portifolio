import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { brandAssets, navItems, personal } from '@/data/personal'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-[#EDBB00]/20 bg-[#060A14]/88 py-3 backdrop-blur-md'
          : 'bg-transparent py-5'
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-14"
      >
        {/* Brand Identity using Yahia's actual YS Logo */}
        <a
          href="#hero"
          className="group inline-flex items-center gap-3 focus:outline-none"
        >
          <span className="relative flex h-10 w-10 items-center justify-center border border-[#EDBB00]/35 bg-[#0C1324] p-1.5 transition-colors duration-300 group-hover:border-[#EDBB00]">
            <img
              src={brandAssets.logoTransparent}
              alt="Yahia Saad YS monogram"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[2px] -top-[2px] h-1.5 w-1.5 bg-[#EDBB00]"
            />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-bold tracking-tight text-white">
              {personal.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDBB00]/85">
              Software Engineer
            </span>
          </span>
        </a>

        {/* Desktop Editorial Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#9CA8C2] transition-colors hover:text-white"
              >
                <span className="font-mono text-[10px] text-[#EDBB00]">
                  {item.index}
                </span>
                <span className="relative">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#EDBB00] transition-all duration-300 group-hover:w-full"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={personal.cvPath}
            download
            className="inline-flex items-center gap-1.5 border border-[#EDBB00]/45 bg-[#EDBB00]/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7D34A] transition-all hover:border-[#EDBB00] hover:bg-[#EDBB00] hover:text-[#060A14]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#EDBB00]/35 bg-[#0C1324] text-white transition-colors hover:border-[#EDBB00] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-b border-[#EDBB00]/25 bg-[#060A14]/98 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <ul className="divide-y divide-white/[0.06]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-sm font-medium uppercase tracking-[0.14em] text-[#D5DDF0] transition-colors hover:text-[#EDBB00]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#EDBB00]">
                    {item.index}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-2">
            <a
              href={personal.cvPath}
              download
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 border border-[#EDBB00]/60 bg-[#EDBB00]/12 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F7D34A]"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
