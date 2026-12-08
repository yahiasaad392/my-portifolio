import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

interface LogoLoopProps {
  items: string[]
  durationSeconds?: number
  className?: string
}

export default function LogoLoop({
  items,
  durationSeconds = 36,
  className,
}: LogoLoopProps) {
  const loopItems = [...items, ...items]

  return (
    <div
      aria-label="Core technologies"
      className={cn(
        'logo-loop-container relative overflow-hidden py-4',
        className
      )}
    >
      {/* Edge gradient masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060A14] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060A14] to-transparent sm:w-28"
      />

      <div
        className="animate-logo-loop flex w-max items-center gap-4"
        style={{ '--loop-duration': `${durationSeconds}s` } as CSSProperties}
      >
        {loopItems.map((tech, index) => (
          <div
            key={`${tech}-${index}`}
            className="flex items-center gap-3 rounded-full border border-white/[0.08] bg-[#0C1324]/90 px-4 py-2 text-sm font-medium text-[#D5DDF0] transition-colors hover:border-[#004D98]/60 hover:text-white"
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-2 w-2 rounded-full',
                index % 3 === 0
                  ? 'bg-[#2E86DE]'
                  : index % 3 === 1
                    ? 'bg-[#A50044]'
                    : 'bg-[#EDBB00]'
              )}
            />
            <span className="font-mono text-xs tracking-wide sm:text-sm">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
