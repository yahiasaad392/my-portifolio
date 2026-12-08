import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface StarBorderProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
  color?: string
  speed?: string
  innerClassName?: string
}

export default function StarBorder({
  children,
  className,
  innerClassName,
  color = '#EDBB00',
  speed = '5.5s',
  ...props
}: StarBorderProps) {
  return (
    <a
      {...props}
      className={cn(
        'group relative inline-block overflow-hidden rounded-full p-[1.5px] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="animate-star-movement-bottom pointer-events-none absolute -bottom-2.5 -right-[250%] z-0 h-[55%] w-[300%] rounded-full opacity-80"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 14%)`,
          animationDuration: speed,
        }}
      />
      <span
        aria-hidden="true"
        className="animate-star-movement-top pointer-events-none absolute -top-2.5 -left-[250%] z-0 h-[55%] w-[300%] rounded-full opacity-80"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 14%)`,
          animationDuration: speed,
        }}
      />
      <span
        className={cn(
          'relative z-10 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-gradient-to-r from-[#004D98] via-[#0F2A56] to-[#7A0939] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(0,77,152,0.35)] transition-all duration-300 group-hover:brightness-110',
          innerClassName
        )}
      >
        {children}
      </span>
    </a>
  )
}
