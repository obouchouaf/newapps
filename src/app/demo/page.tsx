'use client'
import { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { StatCard } from '@/components/ui/StatCard'
import { RevenueChart } from '@/components/charts/RevenueChart'
import { ViewsChart } from '@/components/charts/ViewsChart'
import { RPMChart } from '@/components/charts/RPMChart'
import { CountryChart } from '@/components/charts/CountryChart'
import { TopVideosTable } from '@/components/charts/TopVideosTable'
import { AISummary } from '@/components/AISummary'
import { parseYouTubeCSV, type ParsedAnalytics } from '@/lib/csv-parser'
import { formatCurrency, formatNumber } from '@/lib/utils'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

const DEMO_CSV = `Date,Views,Watch time (hours),Subscribers,Your estimated revenue (USD),Revenue per mille (RPM) (USD),CPM (USD),Impressions,Impressions click-through rate (%),Video title,Video ID,Country
2024-01-01,12500,850,45,$62.50,$5.00,$8.20,95000,4.2,My Best Video Ever,vid001,United States
2024-01-02,14200,960,52,$71.00,$5.01,$8.50,108000,4.5,How I Made $10k,vid002,United Kingdom
2024-01-03,11800,800,38,$59.00,$5.00,$8.10,90000,4.0,My Best Video Ever,vid001,Canada
2024-01-04,16500,1100,60,$82.50,$5.00,$8.80,125000,4.8,Tutorial #47,vid003,United States
2024-01-05,19800,1320,75,$99.00,$5.00,$9.10,150000,5.1,How I Made $10k,vid002,Australia
2024-01-06,22100,1480,88,$110.50,$5.00,$9.30,168000,5.3,My Best Video Ever,vid001,Germany
2024-01-07,18700,1250,70,$93.50,$5.00,$9.00,142000,5.0,Tutorial #47,vid003,France
2024-01-08,15600,1040,58,$78.00,$5.00,$8.60,118000,4.6,Vlog #12,vid004,United States
2024-01-09,13400,895,48,$67.00,$5.00,$8.30,102000,4.3,How I Made $10k,vid002,India
2024-01-10,17200,1150,65,$86.00,$5.00,$8.90,130000,4.9,My Best Video Ever,vid001,Brazil
2024-01-11,20500,1370,80,$102.50,$5.00,$9.20,155000,5.2,Tutorial #47,vid003,United States
2024-01-12,24800,1660,95,$124.00,$5.00,$9.50,188000,5.5,Vlog #12,vid004,Netherlands
2024-01-13,21300,1425,84,$106.50,$5.00,$9.30,161000,5.3,My Best Video Ever,vid001,United States
2024-01-14,18900,1265,72,$94.50,$5.00,$9.00,143000,5.0,How I Made $10k,vid002,Japan
2024-01-15,25600,1715,98,$128.00,$5.00,$9.60,194000,5.6,Tutorial #47,vid003,United States
2024-01-16,23400,1565,90,$117.00,$5.00,$9.40,177000,5.4,Growth Hack #3,vid005,Mexico
2024-01-17,27800,1860,108,$139.00,$5.00,$9.70,211000,5.7,My Best Video Ever,vid001,United States
2024-01-18,31200,2085,122,$156.00,$5.00,$10.00,237000,5.9,Vlog #12,vid004,Canada
2024-01-19,28700,1920,112,$143.50,$5.00,$9.80,218000,5.8,Tutorial #47,vid003,United Kingdom
2024-01-20,33500,2240,130,$167.50,$5.00,$10.20,254000,6.1,Growth Hack #3,vid005,United States`

export default function DemoPage() {
  const [analytics, setAnalytics] = useState<ParsedAnalytics | null>(null)

  useEffect(() => {
    const result = parseYouTubeCSV(DEMO_CSV)
    setAnalytics(result)
  }, [])

  if (!analytics) return null

  const { summary, rows } = analytics

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />

      {/* Demo banner */}
      <div className="border-b py-2.5 px-4 text-center text-sm" style={{ background: 'rgba(99,102,241,0.1)', borderColor: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}>
        📊 You&apos;re viewing demo data.{' '}
        <Link href="/signup" className="font-medium text-indigo-400 hover:text-indigo-300 underline">Sign up free</Link>
        {' '}to upload your own CSV.
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Demo Dashboard</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Sample channel · Jan 1 – Jan 20, 2024</p>
          </div>
          <Link href="/signup"><Button>Try with your data →</Button></Link>
        </div>

        <div className="space-y-6 fade-in">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Revenue" value={formatCurrency(summary.totalRevenue)} color="indigo"
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
            <StatCard label="Total Views" value={formatNumber(summary.totalViews)} color="green"
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>} />
            <StatCard label="Watch Hours" value={formatNumber(summary.totalWatchHours)} color="yellow" subtext="hours"
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
            <StatCard label="Avg RPM" value={formatCurrency(summary.avgRpm)} color="blue" subtext={`CTR ${summary.avgCtr.toFixed(1)}%`}
              icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>} />
          </div>

          <div className="grid lg:grid-cols-4 gap-4"><RevenueChart rows={rows} /></div>
          <div className="grid lg:grid-cols-4 gap-4"><ViewsChart rows={rows} /></div>
          <div className="grid lg:grid-cols-2 gap-4">
            <RPMChart rows={rows} />
            <CountryChart countries={summary.topCountries} />
          </div>
          {summary.topVideos.length > 0 && (
            <div className="grid lg:grid-cols-4 gap-4"><TopVideosTable videos={summary.topVideos} /></div>
          )}
          <AISummary analytics={analytics} isPro={false} />
        </div>
      </div>
    </div>
  )
}
