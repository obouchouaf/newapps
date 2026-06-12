import { cn } from '@/lib/utils'
import { Card } from './Card'

interface StatCardProps {
  label: string
  value: string
  change?: number
  subtext?: string
  icon?: React.ReactNode
  color?: 'indigo' | 'green' | 'yellow' | 'blue'
  className?: string
}

export function StatCard({ label, value, change, subtext, icon, color = 'indigo', className }: StatCardProps) {
  const colorMap = {
    indigo: 'text-indigo-400 bg-indigo-500/10',
    green: 'text-emerald-400 bg-emerald-500/10',
    yellow: 'text-amber-400 bg-amber-500/10',
    blue: 'text-blue-400 bg-blue-500/10',
  }

  return (
    <Card className={cn('fade-in', className)}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {label}
        </p>
        {icon && (
          <div className={cn('p-2 rounded-lg', colorMap[color])}>
            {icon}
          </div>
        )}
      </div>
      <p className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
        {value}
      </p>
      {(change !== undefined || subtext) && (
        <div className="mt-2 flex items-center gap-2">
          {change !== undefined && (
            <span className={cn('text-xs font-medium', change >= 0 ? 'text-emerald-400' : 'text-red-400')}>
              {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
            </span>
          )}
          {subtext && <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{subtext}</span>}
        </div>
      )}
    </Card>
  )
}
