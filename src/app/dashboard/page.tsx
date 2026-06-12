'use client'
import { useState, useCallback } from 'react'
import { Navbar } from '@/components/Navbar'
import { UploadZone } from '@/components/UploadZone'
import { StatCard } from '@/components/ui/StatCard'
import { RevenueChart } from '@/components/charts/RevenueChart'
import { ViewsChart } from '@/components/charts/ViewsChart'
import { RPMChart } from '@/components/charts/RPMChart'
import { CountryChart } from '@/components/charts/CountryChart'
import { TopVideosTable } from '@/components/charts/TopVideosTable'
import { AISummary } from '@/components/AISummary'
import { PDFDownload } from '@/components/PDFDownload'
import { Button } from '@/components/ui/Button'
import { parseYouTubeCSV, type ParsedAnalytics } from '@/lib/csv-parser'
import { formatCurrency, formatNumber } from '@/lib/utils'

// Demo data for first-time experience
const DEMO_CSV = `Date,Views,Watch time (hours),Subscribers,Your estimated revenue (USD),Revenue per mille (RPM) (USD),CPM (USD),Impressions,Impressions click-through rate (%)
2024-01-01,12500,850,45,$62.50,$5.00,$8.20,95000,4.2
2024-01-02,14200,960,52,$71.00,$5.00,$8.50,108000,4.5
2024-01-03,11800,800,38,$59.00,$5.00,$8.10,90000,4.0
2024-01-04,16500,1100,60,$82.50,$5.00,$8.80,125000,4.8
2024-01-05,19800,1320,75,$99.00,$5.00,$9.10,150000,5.1
2024-01-06,22100,1480,88,$110.50,$5.00,$9.30,168000,5.3
2024-01-07,18700,1250,70,$93.50,$5.00,$9.00,142000,5.0
2024-01-08,15600,1040,58,$78.00,$5.00,$8.60,118000,4.6
2024-01-09,13400,895,48,$67.00,$5.00,$8.30,102000,4.3
2024-01-10,17200,1150,65,$86.00,$5.00,$8.90,130000,4.9
2024-01-11,20500,1370,80,$102.50,$5.00,$9.20,155000,5.2
2024-01-12,24800,1660,95,$124.00,$5.00,$9.50,188000,5.5
2024-01-13,21300,1425,84,$106.50,$5.00,$9.30,161000,5.3
2024-01-14,18900,1265,72,$94.50,$5.00,$9.00,143000,5.0
2024-01-15,25600,1715,98,$128.00,$5.00,$9.60,194000,5.6`

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<ParsedAnalytics | null>(null)
  const [filename, setFilename] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const isPro = false // In real app: check from user profile/subscription

  const handleParsed = useCallback((csvText: string, name: string) => {
    setLoading(true)
    setTimeout(() => {
      try {
        const result = parseYouTubeCSV(csvText)
        setAnalytics(result)
        setFilename(name)
      } catch (e) {
        alert('Failed to parse CSV. Please ensure it is a valid YouTube Analytics export.')
        console.error(e)
      } finally {
        setLoading(false)
      }
    }, 600) // brief UX delay for "analysis" feel
  }, [])

  const loadDemo = () => handleParsed(DEMO_CSV, 'demo-data.csv')

  const { summary, rows } = analytics || { summary: null, rows: [] }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Analytics Dashboard</h1>
            {filename && (
              <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                Source: {filename}
                {summary?.dateRange.start && ` · ${summary.dateRange.start} → ${summary.dateRange.end}`}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {analytics && (
              <>
                <PDFDownload analytics={analytics} isPro={isPro} filename={filename || undefined} />
                <Button variant="ghost" size="sm" onClick={() => { setAnalytics(null); setFilename(null) }}>
                  ← New upload
                </Button>
              </>
            )}
          </div>
        </div>

        {!analytics ? (
          /* Upload state */
          <div className="max-w-2xl mx-auto">
            <UploadZone onParsed={handleParsed} loading={loading} />
            <div className="mt-6 text-center">
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                Don&apos;t have a CSV ready?
              </p>
              <Button variant="ghost" size="sm" onClick={loadDemo}>
                Load demo data →
              </Button>
            </div>

            {/* How to export guide */}
            <div className="mt-10 rounded-xl border p-6" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: 'var(--text-primary)' }}>How to export from YouTube Studio</h3>
              <ol className="space-y-3">
                {[
                  'Go to YouTube Studio → Analytics',
                  'Select your date range (up to 365 days)',
                  'Click "See more" on any metric',
                  'Click the "Export" button (↓) → Download CSV',
                  'Upload the file here',
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          /* Analytics dashboard */
          <div className="space-y-6 fade-in">
            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Total Revenue"
                value={formatCurrency(summary!.totalRevenue)}
                color="indigo"
                icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              />
              <StatCard
                label="Total Views"
                value={formatNumber(summary!.totalViews)}
                color="green"
                icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
              />
              <StatCard
                label="Watch Hours"
                value={formatNumber(summary!.totalWatchHours)}
                subtext="hours"
                color="yellow"
                icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              />
              <StatCard
                label="Avg RPM"
                value={formatCurrency(summary!.avgRpm)}
                subtext={`CTR ${summary!.avgCtr.toFixed(1)}%`}
                color="blue"
                icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
              />
            </div>

            {/* Charts row 1 */}
            <div className="grid lg:grid-cols-4 gap-4">
              <RevenueChart rows={rows} />
            </div>
            <div className="grid lg:grid-cols-4 gap-4">
              <ViewsChart rows={rows} />
            </div>

            {/* Charts row 2 */}
            <div className="grid lg:grid-cols-2 gap-4">
              <RPMChart rows={rows} />
              <CountryChart countries={summary!.topCountries} />
            </div>

            {/* Top videos */}
            {summary!.topVideos.length > 0 && (
              <div className="grid lg:grid-cols-4 gap-4">
                <TopVideosTable videos={summary!.topVideos} />
              </div>
            )}

            {/* AI Summary */}
            <AISummary analytics={analytics} isPro={isPro} />
          </div>
        )}
      </div>
    </div>
  )
}
