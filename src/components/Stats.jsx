import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const stats = [
  { number: 8, suffix: '+', label: 'Projects Built' },
  { number: 15, suffix: '+', label: 'Technologies' },
  { number: 4, suffix: '', label: 'Certifications' },
  { number: 2026, suffix: '', label: 'CS Graduate' },
]

function AnimatedNumber({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true
          const duration = 1500
          const steps = 40
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="stats__number">
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <div className="stats">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stats__item">
              <AnimatedNumber target={stat.number} suffix={stat.suffix} />
              <p className="stats__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
