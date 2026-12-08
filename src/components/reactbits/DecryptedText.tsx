import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface DecryptedTextProps {
  text: string
  speed?: number
  characters?: string
  className?: string
  encryptedClassName?: string
  animateOn?: 'hover' | 'both'
}

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/'

export default function DecryptedText({
  text,
  speed = 38,
  characters = DEFAULT_CHARS,
  className,
  encryptedClassName = 'text-[#EDBB00]',
  animateOn = 'both',
}: DecryptedTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const [displayText, setDisplayText] = useState(text)
  const [revealedCount, setRevealedCount] = useState(text.length)
  const [isScrambling, setIsScrambling] = useState(false)
  const containerRef = useRef<HTMLSpanElement>(null)
  const intervalRef = useRef<number | null>(null)
  const hasViewedRef = useRef(false)

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const runScramble = useCallback(() => {
    if (prefersReducedMotion) return
    clearTimer()
    setIsScrambling(true)

    let revealed = 0
    const len = text.length

    intervalRef.current = window.setInterval(() => {
      revealed += 1
      setRevealedCount(revealed)

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' '
          if (idx < revealed) return char
          return characters[Math.floor(Math.random() * characters.length)]
        })
        .join('')

      setDisplayText(next)

      if (revealed >= len) {
        clearTimer()
        setDisplayText(text)
        setIsScrambling(false)
      }
    }, speed)
  }, [characters, clearTimer, prefersReducedMotion, speed, text])

  useEffect(() => {
    if (animateOn !== 'both' || prefersReducedMotion) return
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasViewedRef.current) {
          hasViewedRef.current = true
          runScramble()
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimer()
    }
  }, [animateOn, clearTimer, prefersReducedMotion, runScramble])

  useEffect(() => () => clearTimer(), [clearTimer])

  return (
    <span
      ref={containerRef}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') runScramble()
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') runScramble()
      }}
      className={cn('inline-block cursor-pointer select-none', className)}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {displayText.split('').map((char, idx) => {
          const isEncrypted = isScrambling && idx >= revealedCount && char !== ' '
          return (
            <span
              key={idx}
              className={isEncrypted ? encryptedClassName : undefined}
            >
              {char}
            </span>
          )
        })}
      </span>
    </span>
  )
}
