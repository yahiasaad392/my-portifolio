import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

interface CipherPortraitProps {
  src: string
  alt: string
  className?: string
  lensRadius?: number
}

const CIPHER_CHARS = '01ABCDEF973#$/+*%@XYZS'
const COLORS = ['#EDBB00', '#F7D34A', '#4EA1FF', '#FF3B7F', '#9CA8C2']

export default function CipherPortrait({
  src,
  alt,
  className,
  lensRadius = 108,
}: CipherPortraitProps) {
  const prefersReducedMotion = useReducedMotion()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  })
  const rafRef = useRef<number | null>(null)
  const lastTickRef = useRef(0)
  const gridRef = useRef<string[]>([])
  const [isActive, setIsActive] = useState(false)

  const syncCanvas = useCallback(() => {
    const img = imgRef.current
    const canvas = canvasRef.current
    if (!img || !canvas) return
    const rect = img.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(rect.width * dpr)
    canvas.height = Math.round(rect.height * dpr)
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    const ctx = canvas.getContext('2d')
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }, [])

  const drawCipherLens = useCallback(
    (now: number) => {
      const img = imgRef.current
      const canvas = canvasRef.current
      if (!img || !canvas || !img.complete) {
        rafRef.current = null
        return
      }

      const ctx = canvas.getContext('2d')
      if (!ctx) {
        rafRef.current = null
        return
      }

      const rect = img.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      const { x, y, active } = pointerRef.current
      if (!active || prefersReducedMotion) {
        rafRef.current = null
        return
      }

      const cellW = 11
      const cellH = 14
      const cols = Math.ceil(w / cellW)
      const rows = Math.ceil(h / cellH)
      const total = cols * rows

      // Scramble cipher matrix ~14 times per second for crisp hacker/editorial feel
      if (gridRef.current.length !== total || now - lastTickRef.current > 70) {
        lastTickRef.current = now
        if (gridRef.current.length !== total) {
          gridRef.current = Array.from(
            { length: total },
            () => CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)]
          )
        } else {
          // Mutate ~35% of glyphs inside the lens area each tick
          const minCol = Math.max(0, Math.floor((x - lensRadius) / cellW))
          const maxCol = Math.min(cols - 1, Math.ceil((x + lensRadius) / cellW))
          const minRow = Math.max(0, Math.floor((y - lensRadius) / cellH))
          const maxRow = Math.min(rows - 1, Math.ceil((y + lensRadius) / cellH))
          for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
              if (Math.random() < 0.38) {
                gridRef.current[r * cols + c] =
                  CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)]
              }
            }
          }
        }
      }

      ctx.save()

      // 1. Clip to circular hover lens
      ctx.beginPath()
      ctx.arc(x, y, lensRadius, 0, Math.PI * 2)
      ctx.clip()

      // 2. Deep encrypted backdrop inside lens
      const bgGrad = ctx.createRadialGradient(x, y, 6, x, y, lensRadius)
      bgGrad.addColorStop(0, 'rgba(6, 10, 20, 0.94)')
      bgGrad.addColorStop(0.7, 'rgba(8, 15, 32, 0.86)')
      bgGrad.addColorStop(1, 'rgba(6, 10, 20, 0.1)')
      ctx.fillStyle = bgGrad
      ctx.fillRect(
        x - lensRadius,
        y - lensRadius,
        lensRadius * 2,
        lensRadius * 2
      )

      // 3. Draw glowing cipher glyphs inside lens
      ctx.font = '600 11px "JetBrains Mono", ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const minCol = Math.max(0, Math.floor((x - lensRadius) / cellW))
      const maxCol = Math.min(cols - 1, Math.ceil((x + lensRadius) / cellW))
      const minRow = Math.max(0, Math.floor((y - lensRadius) / cellH))
      const maxRow = Math.min(rows - 1, Math.ceil((y + lensRadius) / cellH))

      for (let r = minRow; r <= maxRow; r++) {
        for (let c = minCol; c <= maxCol; c++) {
          const cx = c * cellW + cellW / 2
          const cy = r * cellH + cellH / 2
          const dist = Math.hypot(cx - x, cy - y)
          if (dist > lensRadius) continue

          const fade = Math.max(0, 1 - dist / lensRadius)
          const idx = r * cols + c
          const glyph = gridRef.current[idx] ?? '0'
          const color = COLORS[(r * 7 + c * 3) % COLORS.length]

          ctx.globalAlpha = Math.min(1, fade * 1.35)
          ctx.fillStyle = color
          ctx.fillText(glyph, cx, cy)
        }
      }

      // 4. Subtle gold scanner rim around lens
      ctx.globalAlpha = 0.65
      ctx.strokeStyle = '#EDBB00'
      ctx.lineWidth = 1.25
      ctx.beginPath()
      ctx.arc(x, y, lensRadius - 1, 0, Math.PI * 2)
      ctx.stroke()

      ctx.restore()

      // 5. Mask strictly to the portrait's real alpha silhouette!
      ctx.save()
      ctx.globalCompositeOperation = 'destination-in'
      ctx.drawImage(img, 0, 0, w, h)
      ctx.restore()

      rafRef.current = requestAnimationFrame(drawCipherLens)
    },
    [lensRadius, prefersReducedMotion]
  )

  const startLoop = useCallback(() => {
    if (rafRef.current === null && !prefersReducedMotion) {
      rafRef.current = requestAnimationFrame(drawCipherLens)
    }
  }, [drawCipherLens, prefersReducedMotion])

  const updatePointer = (e: PointerEvent<HTMLDivElement>) => {
    const img = imgRef.current
    if (!img) return
    const rect = img.getBoundingClientRect()
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    }
    setIsActive(true)
    startLoop()
  }

  const clearPointer = () => {
    pointerRef.current.active = false
    setIsActive(false)
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }

  useEffect(() => {
    syncCanvas()
    const ro = new ResizeObserver(syncCanvas)
    if (imgRef.current) ro.observe(imgRef.current)
    window.addEventListener('resize', syncCanvas, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', syncCanvas)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [syncCanvas])

  return (
    <div
      ref={wrapperRef}
      data-cursor="target"
      onPointerEnter={updatePointer}
      onPointerMove={updatePointer}
      onPointerDown={updatePointer}
      onPointerLeave={clearPointer}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') {
          window.setTimeout(clearPointer, 900)
        }
      }}
      className={cn(
        'relative flex items-end justify-center select-none touch-pan-y',
        className
      )}
    >
      {/* Dynamic Blaugrana + Gold Studio Aura Behind Silhouette (hidden blur on small mobile for 60fps) */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: isActive ? 0.92 : 0.52,
                scale: isActive ? 1.08 : 0.96,
              }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-[18%] hidden h-[320px] w-[320px] rounded-full blur-3xl sm:block sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(0, 77, 152, 0.55), rgba(165, 0, 68, 0.42) 55%, rgba(237, 187, 0, 0.22) 85%, transparent 100%)',
        }}
      />

      {/* Subtle Dashed Gold Architectural Ring */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                rotate: isActive ? 25 : 0,
                scale: isActive ? 1.05 : 1,
                borderColor: isActive
                  ? 'rgba(237, 187, 0, 0.6)'
                  : 'rgba(237, 187, 0, 0.2)',
              }
        }
        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        className="pointer-events-none absolute top-[14%] h-[300px] w-[300px] rounded-full border border-dashed sm:h-[390px] sm:w-[390px]"
      />

      {/* Transparent Portrait + Silhouette-Clipped Cipher Canvas */}
      <div className="relative z-20 inline-block">
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={syncCanvas}
          draggable={false}
          className="block max-h-[540px] w-auto object-contain transition-[filter] duration-300 sm:max-h-[620px]"
          style={{
            filter: isActive
              ? 'drop-shadow(0 0 24px rgba(237, 187, 0, 0.34)) drop-shadow(0 18px 36px rgba(0, 77, 152, 0.4))'
              : 'drop-shadow(0 18px 36px rgba(0, 0, 0, 0.72))',
            maskImage:
              'linear-gradient(to bottom, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 85%, transparent 100%)',
          }}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            maskImage:
              'linear-gradient(to bottom, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 85%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle Gold Baseline Status */}
      <div className="pointer-events-none absolute inset-x-4 bottom-0 z-30 flex items-center justify-between border-t border-[#EDBB00]/35 pt-2.5 font-mono text-[10px] uppercase tracking-[0.2em]">
        <span className="text-[#EDBB00]">
          {isActive ? 'CIPHER SCAN ACTIVE' : 'HOVER TO DECRYPT'}
        </span>
        <span className="text-[#9CA8C2]">YAHIA SAAD · CS &apos;26</span>
      </div>
    </div>
  )
}
