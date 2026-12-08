import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ShinyTextProps {
  text?: string
  children?: ReactNode
  disabled?: boolean
  speed?: number
  className?: string
}

export default function ShinyText({
  text,
  children,
  disabled = false,
  speed = 4.5,
  className,
}: ShinyTextProps) {
  const content = children ?? text

  return (
    <span
      className={cn(
        'inline-block bg-clip-text text-transparent',
        !disabled && 'animate-shiny-text',
        className
      )}
      style={
        {
          '--shiny-speed': `${speed}s`,
          backgroundImage:
            'linear-gradient(110deg, #B89100 0%, #EDBB00 32%, #FFF5CC 50%, #EDBB00 68%, #B89100 100%)',
        } as CSSProperties
      }
    >
      {content}
    </span>
  )
}
