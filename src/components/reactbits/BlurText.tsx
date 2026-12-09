import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface BlurTextProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
  animateBy?: 'words' | 'block'
}

/**
 * GPU-composited editorial text reveal (transform + opacity only — zero mobile blur jank).
 */
export default function BlurText({
  text,
  className,
  as = 'h2',
  delay = 0,
  animateBy = 'words',
}: BlurTextProps) {
  const Tag = as

  if (animateBy === 'block') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    )
  }

  const words = text.split(' ')

  return (
    <Tag className={cn('flex flex-wrap gap-x-[0.28em] gap-y-1', className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block will-change-transform"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.42,
            delay: delay + Math.min(idx, 8) * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  )
}
