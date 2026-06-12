'use client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Card } from '@/components/ui/Card'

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

export function RPMChart({ rows }: { rows: any[] }) {
  const data = rows.filter((r) => r.date && r.rpm).slice(-90).map((r) => ({ date: r.date, RPM: r.rpm, CPM: r.cpm }))
  const avgRpm = data.length ? data.reduce((s, r) => s + r.RPM, 0) / data.length : 0

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>RPM Evolution</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Revenue per 1,000 views</p>
        </div>
        <span className="text-xs font-medium text-amber-400 bg-amber-500/10 px-2 py-1 rounded-md">
          Avg ${avgRpm.toFixed(2)}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} width={40} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={avgRpm} stroke="var(--border-subtle)" strokeDasharray="4 4" />
          <Line type="monotone" dataKey="RPM" stroke="#f59e0b" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="CPM" stroke="#3b82f6" strokeWidth={2} dot={false} strokeDasharray="4 4" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
