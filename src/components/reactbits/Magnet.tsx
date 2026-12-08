import { useRef, type PointerEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { cn } from '@/lib/utils'

interface MagnetProps {
  children: ReactNode
  padding?: number
  magnetStrength?: number
  maxOffset?: number
  disabled?: boolean
  wrapperClassName?: string
  innerClassName?: string
}

export default function Magnet({
  children,
  magnetStrength = 3,
  maxOffset = 14,
  disabled = false,
  wrapperClassName,
  innerClassName,
}: MagnetProps) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 180, damping: 18, mass: 0.8 })
  const y = useSpring(rawY, { stiffness: 180, damping: 18, mass: 0.8 })

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) / magnetStrength
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) / magnetStrength
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)))
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)))
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('inline-block', wrapperClassName)}
    >
      <motion.div
        style={disabled || prefersReducedMotion ? undefined : { x, y }}
        whileTap={disabled || prefersReducedMotion ? undefined : { scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className={cn('inline-block will-change-transform', innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  )
}
