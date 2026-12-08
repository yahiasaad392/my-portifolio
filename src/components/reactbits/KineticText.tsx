import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface KineticTextProps {
  text: string
  className?: string
  hoverColor?: string
}

export default function KineticText({
  text,
  className,
  hoverColor = '#EDBB00',
}: KineticTextProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={cn('inline-flex flex-wrap', className)}>
      {text.split('').map((char, idx) =>
        char === ' ' ? (
          <span key={idx} className="inline-block w-[0.28em]">
            &nbsp;
          </span>
        ) : (
          <motion.span
            key={idx}
            whileHover={{
              y: -7,
              scale: 1.08,
              color: hoverColor,
              transition: { type: 'spring', stiffness: 420, damping: 16 },
            }}
            whileTap={{
              y: -4,
              color: hoverColor,
            }}
            className="inline-block cursor-default transition-colors will-change-transform"
          >
            {char}
          </motion.span>
        )
      )}
    </span>
  )
}
