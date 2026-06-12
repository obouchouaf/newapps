'use client'
import { useState } from 'react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Badge } from './ui/Badge'
import type { ParsedAnalytics } from '@/lib/csv-parser'

interface Props {
  analytics: ParsedAnalytics
  isPro: boolean
}

export function AISummary({ analytics, isPro }: Props) {
  const [summary, setSummary] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generate = async () => {
    if (!isPro) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/ai-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ summary: analytics.summary }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to generate summary')
      setSummary(data.summary)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="col-span-2 lg:col-span-4">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>AI Executive Summary</h3>
            <Badge variant="purple">GPT-4o</Badge>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            AI-generated insights based on your channel performance
          </p>
        </div>
        {!summary && (
          <Button onClick={generate} loading={loading} disabled={!isPro}>
            {isPro ? '✦ Generate Summary' : '🔒 Pro Feature'}
          </Button>
        )}
      </div>

      {!isPro && (
        <div className="rounded-xl p-6 text-center" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
          <p className="text-2xl mb-2">🔒</p>
          <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Upgrade to Pro</p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Get AI-powered executive summaries with actionable recommendations</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg p-4 bg-red-500/10 border border-red-500/20">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {summary && (
        <div className="space-y-4 fade-in">
          {summary.split('\n\n').filter(Boolean).map((para, i) => (
            <p key={i} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {para}
            </p>
          ))}
          <Button variant="ghost" size="sm" onClick={() => setSummary(null)}>
            Regenerate
          </Button>
        </div>
      )}

      {isPro && !summary && !loading && !error && (
        <div className="rounded-xl p-8 text-center" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">✦</span>
          </div>
          <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Ready to analyze</p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Click "Generate Summary" to get AI insights</p>
        </div>
      )}
    </Card>
  )
}
