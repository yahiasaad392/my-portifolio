import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface BlurTextProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
  animateBy?: 'words' | 'block'
}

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
        initial={{ opacity: 0, filter: 'blur(10px)', y: 16 }}
        whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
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
          className="inline-block will-change-[transform,filter,opacity]"
          initial={{ opacity: 0, filter: 'blur(10px)', y: 18 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.55,
            delay: delay + idx * 0.055,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  )
}
