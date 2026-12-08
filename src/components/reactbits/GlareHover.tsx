import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface GlareHoverProps {
  children: ReactNode
  glareColor?: string
  glareOpacity?: number
  glareAngle?: number
  duration?: number
  className?: string
}

export default function GlareHover({
  children,
  glareColor = '#EDBB00',
  glareOpacity = 0.28,
  glareAngle = -35,
  duration = 750,
  className,
}: GlareHoverProps) {
  const prefersReducedMotion = useReducedMotion()
  const [sweepKey, setSweepKey] = useState(0)

  const triggerSweep = () => {
    if (!prefersReducedMotion) {
      setSweepKey((k) => k + 1)
    }
  }

  return (
    <motion.div
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') triggerSweep()
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') triggerSweep()
      }}
      onViewportEnter={triggerSweep}
      viewport={{ once: true, amount: 0.45 }}
      className={cn('relative overflow-hidden', className)}
    >
      {children}

      {!prefersReducedMotion && sweepKey > 0 && (
        <motion.span
          key={sweepKey}
          aria-hidden="true"
          initial={{ x: '-140%', opacity: 0 }}
          animate={{ x: '160%', opacity: [0, glareOpacity, 0] }}
          transition={{ duration: duration / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-[-30%] left-0 z-20 w-[45%]"
          style={{
            transform: `rotate(${glareAngle}deg)`,
            background: `linear-gradient(90deg, transparent 0%, ${glareColor} 50%, transparent 100%)`,
          }}
        />
      )}
    </motion.div>
  )
}
