import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface UnderlineSweepTextProps {
  text: string
  className?: string
  lineColor?: string
}

/**
 * Editorial gold hairline underline sweep + subtle tracking lift on hover/tap.
 */
export default function UnderlineSweepText({
  text,
  className,
  lineColor = 'linear-gradient(90deg, #EDBB00 0%, #2E86DE 65%, #A50044 100%)',
}: UnderlineSweepTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const [active, setActive] = useState(false)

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
        'relative inline-block cursor-pointer pb-1 transition-all duration-300',
        active && 'text-[#F7D34A] tracking-[0.01em]',
        className
      )}
    >
      <span>{text}</span>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ background: lineColor, transformOrigin: 'left center' }}
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full"
      />
    </span>
  )
}
