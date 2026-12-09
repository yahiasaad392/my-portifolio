import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { useReducedMotion } from 'motion/react'

interface Spark {
  x: number
  y: number
  angle: number
  startTime: number
  color: string
}

interface ClickSparkProps {
  children: ReactNode
  sparkColors?: string[]
  sparkSize?: number
  sparkRadius?: number
  sparkCount?: number
  duration?: number
  className?: string
}

export default function ClickSpark({
  children,
  sparkColors = ['#EDBB00', '#F7D34A', '#2E86DE', '#A50044'],
  sparkSize = 9,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 420,
  className = '',
}: ClickSparkProps) {
  const prefersReducedMotion = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sparksRef = useRef<Spark[]>([])
  const rafRef = useRef<number | null>(null)

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }, [])

  useEffect(() => {
    syncCanvasSize()
    window.addEventListener('resize', syncCanvasSize, { passive: true })
    return () => {
      window.removeEventListener('resize', syncCanvasSize)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [syncCanvasSize])

  const drawFrame = useCallback(
    (now: number) => {
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (!canvas || !ctx) return

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime
        if (elapsed >= duration) return false

        const progress = elapsed / duration
        const eased = progress * (2 - progress)
        const distance = eased * sparkRadius
        const lineLength = sparkSize * (1 - eased)

        const x1 = spark.x + distance * Math.cos(spark.angle)
        const y1 = spark.y + distance * Math.sin(spark.angle)
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle)
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle)

        ctx.strokeStyle = spark.color
        ctx.globalAlpha = 1 - eased
        ctx.lineWidth = 1.75
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()

        return true
      })

      ctx.globalAlpha = 1

      if (sparksRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(drawFrame)
      } else {
        rafRef.current = null
      }
    },
    [duration, sparkRadius, sparkSize]
  )

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    // Keep mobile scrolling ultra-lightweight by only firing full-screen canvas sparks on mouse pointer
    if (e.pointerType !== 'mouse') return
    const now = performance.now()
    const baseAngle = Math.random() * Math.PI * 2

    for (let i = 0; i < sparkCount; i++) {
      sparksRef.current.push({
        x: e.clientX,
        y: e.clientY,
        angle: baseAngle + (2 * Math.PI * i) / sparkCount,
        startTime: now,
        color: sparkColors[i % sparkColors.length],
      })
    }

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(drawFrame)
    }
  }

  return (
    <div onPointerDown={handlePointerDown} className={className}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
      />
      {children}
    </div>
  )
}
