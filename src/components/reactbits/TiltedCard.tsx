import { useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { cn } from '@/lib/utils'

interface TiltedCardProps {
  children: ReactNode
  className?: string
  maxRotate?: number
  scaleOnHover?: number
}

const springConfig = { damping: 26, stiffness: 160, mass: 1.1 }

export default function TiltedCard({
  children,
  className,
  maxRotate = 6,
  scaleOnHover = 1.012,
}: TiltedCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const rotateX = useSpring(useMotionValue(0), springConfig)
  const rotateY = useSpring(useMotionValue(0), springConfig)
  const scale = useSpring(1, springConfig)

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const offsetX = e.clientX - rect.left - rect.width / 2
    const offsetY = e.clientY - rect.top - rect.height / 2

    rotateX.set((-offsetY / (rect.height / 2)) * maxRotate)
    rotateY.set((offsetX / (rect.width / 2)) * maxRotate)
  }

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return
    scale.set(scaleOnHover)
  }

  const handlePointerLeave = () => {
    scale.set(1)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn('[perspective:1000px]', className)}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                scale,
                transformStyle: 'preserve-3d',
              }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
