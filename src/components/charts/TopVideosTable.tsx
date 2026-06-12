'use client'
import { Card } from '@/components/ui/Card'
import { formatNumber, formatCurrency } from '@/lib/utils'

interface Video {
  id: string
  title: string
  views: number
  revenue: number
  rpm: number
}

export function TopVideosTable({ videos }: { videos: Video[] }) {
  if (!videos.length) return null

  return (
    <Card className="col-span-2">
      <div className="mb-6">
        <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>Top Videos</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Best performing videos in this period</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['#', 'Title', 'Views', 'Revenue', 'RPM'].map((h) => (
                <th key={h} className="text-left pb-3 pr-4 font-medium text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {videos.slice(0, 10).map((v, i) => (
              <tr
                key={v.id}
                className="transition-colors hover:bg-white/2 group"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <td className="py-3 pr-4">
                  <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </td>
                <td className="py-3 pr-4 max-w-[320px]">
                  <p className="truncate font-medium" style={{ color: 'var(--text-primary)' }} title={v.title}>
                    {v.title || v.id}
                  </p>
                </td>
                <td className="py-3 pr-4 font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {formatNumber(v.views)}
                </td>
                <td className="py-3 pr-4 font-mono text-sm text-emerald-400">
                  {formatCurrency(v.revenue)}
                </td>
                <td className="py-3 pr-4 font-mono text-sm text-amber-400">
                  ${v.rpm.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
