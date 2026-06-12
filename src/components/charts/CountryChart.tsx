'use client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Card } from '@/components/ui/Card'
import { formatNumber, formatCurrency } from '@/lib/utils'

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe', '#f5f3ff', '#eef2ff', '#e0e7ff', '#c7d2fe']

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload
  return (
    <div className="rounded-xl border p-3 text-sm shadow-2xl" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
      <p className="font-medium mb-1" style={{ color: 'var(--text-primary)' }}>{d?.country}</p>
      <p style={{ color: 'var(--text-secondary)' }}>Views: <span className="text-emerald-400 font-bold">{formatNumber(d?.views)}</span></p>
      <p style={{ color: 'var(--text-secondary)' }}>Revenue: <span className="text-indigo-400 font-bold">{formatCurrency(d?.revenue)}</span></p>
    </div>
  )
}

export function CountryChart({ countries }: { countries: { country: string; views: number; revenue: number }[] }) {
  if (!countries.length) return null
  const data = countries.slice(0, 10)

  return (
    <Card>
      <div className="mb-6">
        <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>Country Breakdown</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Top 10 countries by views</p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 60 }}>
          <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickLine={false} axisLine={false} tickFormatter={formatNumber} />
          <YAxis type="category" dataKey="country" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} tickLine={false} axisLine={false} width={55} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="views" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
