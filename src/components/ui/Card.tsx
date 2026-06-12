'use client'
import { cn } from '@/lib/utils'

interface CardProps {
  className?: string
  children: React.ReactNode
  hover?: boolean
  glow?: boolean
}

export function Card({ className, children, hover, glow }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border p-6 transition-all duration-200',
        hover && 'hover:border-indigo-500/30 cursor-pointer',
        glow && 'glow-accent',
        className
      )}
      style={{
        background: 'var(--bg-card)',
        borderColor: 'var(--border)',
      }}
    >
      {children}
    </div>
  )
}
