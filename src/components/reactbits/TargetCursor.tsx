import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="target"]'

export default function TargetCursor() {
  const prefersReducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 })
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const check = () => setEnabled(mq.matches && !prefersReducedMotion)
    check()
    mq.addEventListener('change', check)
    return () => mq.removeEventListener('change', check)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active')
      return
    }

    document.documentElement.classList.add('custom-cursor-active')

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      setIsHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)))
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setIsPressed(true)
    }

    const onPointerUp = () => setIsPressed(false)
    const onMouseLeave = () => setVisible(false)
    const onMouseEnter = () => setVisible(true)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeave)
    document.documentElement.addEventListener('mouseenter', onMouseEnter)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
      document.documentElement.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [enabled, mouseX, mouseY, visible])

  if (!enabled || !visible) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Spring-damped Gold Target Reticle */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHovering ? 46 : 30,
          height: isHovering ? 46 : 30,
          rotate: isHovering ? 45 : 0,
          scale: isPressed ? 0.82 : 1,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2"
      >
        {/* 4 sharp gold corner brackets */}
        <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-[#EDBB00]" />
        <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-[#EDBB00]" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-[#EDBB00]" />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-[#EDBB00]" />

        {/* Subtle Blaugrana glow on interactive hover */}
        <span
          className="absolute inset-1 transition-opacity duration-200"
          style={{
            opacity: isHovering ? 1 : 0,
            background:
              'radial-gradient(circle, rgba(237,187,0,0.16) 0%, rgba(0,77,152,0.12) 60%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Instant Center Gold Precision Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isPressed ? 1.5 : isHovering ? 0.6 : 1,
          backgroundColor: isHovering ? '#F7D34A' : '#EDBB00',
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_10px_rgba(237,187,0,0.85)]"
      />
    </div>
  )
}
