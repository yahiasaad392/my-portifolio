import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface SlotHoverTextProps {
  text: string
  className?: string
  hoverClassName?: string
}

/**
 * Editorial double-layer vertical slot-roll hover animation.
 * Rolls text upward to reveal a highlighted twin on desktop hover or mobile tap.
 */
export default function SlotHoverText({
  text,
  className,
  hoverClassName = 'text-[#EDBB00]',
}: SlotHoverTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const [active, setActive] = useState(false)

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setActive(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setActive(false)
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') setActive((prev) => !prev)
      }}
      className={cn(
        'relative inline-block cursor-pointer overflow-hidden align-bottom leading-[1.15]',
        className
      )}
    >
      <motion.span
        animate={{ y: active ? '-105%' : '0%' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="block will-change-transform"
      >
        {text}
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ y: active ? '0%' : '105%' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'absolute inset-0 block will-change-transform',
          hoverClassName
        )}
      >
        {text}
      </motion.span>
    </span>
  )
}
