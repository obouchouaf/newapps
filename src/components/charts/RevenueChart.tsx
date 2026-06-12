'use client'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/ui/Card'
import type { AnalyticsRow } from '@/lib/csv-parser'

interface Props {
  rows: AnalyticsRow[]
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border p-3 text-sm shadow-2xl" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
      <p className="font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-bold">${p.value?.toFixed(2)}</span>
        </p>
      ))}
    </div>
  )
}

export function RevenueChart({ rows }: Props) {
  const data = rows
    .filter((r) => r.date && r.revenue !== undefined)
    .slice(-90)
    .map((r) => ({ date: r.date, Revenue: r.revenue }))

  return (
    <Card className="col-span-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>Revenue Trend</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Estimated revenue over time</p>
        </div>
        <span className="text-xs px-2 py-1 rounded-md" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>USD</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} width={45} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
