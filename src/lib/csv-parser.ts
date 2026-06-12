import Papa from 'papaparse'

export interface AnalyticsRow {
  date: string
  views: number
  watchTimeHours: number
  subscribers: number
  revenue: number
  rpm: number
  cpm: number
  impressions: number
  ctr: number
  avgViewDuration: string
  country?: string
  videoTitle?: string
  videoId?: string
}

export interface ParsedAnalytics {
  rows: AnalyticsRow[]
  summary: {
    totalViews: number
    totalRevenue: number
    totalWatchHours: number
    avgRpm: number
    avgCtr: number
    topCountries: { country: string; views: number; revenue: number }[]
    topVideos: { title: string; id: string; views: number; revenue: number; rpm: number }[]
    dateRange: { start: string; end: string }
  }
}

function parseNum(val: string | undefined): number {
  if (!val) return 0
  return parseFloat(val.replace(/[$,%]/g, '').replace(',', '')) || 0
}

export function parseYouTubeCSV(csvText: string): ParsedAnalytics {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  })

  const data = result.data

  // Detect columns (YouTube exports vary by report type)
  const sample = data[0] || {}
  const keys = Object.keys(sample)

  const col = {
    date: keys.find((k) => /date/i.test(k)) || 'Date',
    views: keys.find((k) => /^views$/i.test(k) || /video views/i.test(k)) || 'Views',
    watchTime: keys.find((k) => /watch.*time|estimated.*watch/i.test(k)) || 'Watch time (hours)',
    subscribers: keys.find((k) => /subscriber/i.test(k)) || 'Subscribers',
    revenue: keys.find((k) => /estimated.*revenue|your.*revenue/i.test(k)) || 'Your estimated revenue (USD)',
    rpm: keys.find((k) => /^rpm/i.test(k) || /revenue.*1000/i.test(k)) || 'Revenue per mille (RPM) (USD)',
    cpm: keys.find((k) => /^cpm/i.test(k) || /cost.*1000/i.test(k)) || 'CPM (USD)',
    impressions: keys.find((k) => /impressions/i.test(k)) || 'Impressions',
    ctr: keys.find((k) => /click.*through|ctr/i.test(k)) || 'Impressions click-through rate (%)',
    avgViewDuration: keys.find((k) => /average.*duration|avg.*duration/i.test(k)) || 'Average view duration',
    country: keys.find((k) => /country|geography/i.test(k)),
    videoTitle: keys.find((k) => /video title|title/i.test(k)),
    videoId: keys.find((k) => /video id/i.test(k)),
  }

  const rows: AnalyticsRow[] = data.map((row) => ({
    date: row[col.date] || '',
    views: parseNum(row[col.views]),
    watchTimeHours: parseNum(row[col.watchTime]),
    subscribers: parseNum(row[col.subscribers]),
    revenue: parseNum(row[col.revenue]),
    rpm: parseNum(row[col.rpm]),
    cpm: parseNum(row[col.cpm]),
    impressions: parseNum(row[col.impressions]),
    ctr: parseNum(row[col.ctr]),
    avgViewDuration: row[col.avgViewDuration] || '0:00',
    country: col.country ? row[col.country] : undefined,
    videoTitle: col.videoTitle ? row[col.videoTitle] : undefined,
    videoId: col.videoId ? row[col.videoId] : undefined,
  }))

  const totalViews = rows.reduce((s, r) => s + r.views, 0)
  const totalRevenue = rows.reduce((s, r) => s + r.revenue, 0)
  const totalWatchHours = rows.reduce((s, r) => s + r.watchTimeHours, 0)
  const avgRpm = rows.filter((r) => r.rpm > 0).reduce((s, r, _, a) => s + r.rpm / a.length, 0)
  const avgCtr = rows.filter((r) => r.ctr > 0).reduce((s, r, _, a) => s + r.ctr / a.length, 0)

  // Country aggregation
  const countryMap: Record<string, { views: number; revenue: number }> = {}
  rows.filter((r) => r.country).forEach((r) => {
    const c = r.country!
    if (!countryMap[c]) countryMap[c] = { views: 0, revenue: 0 }
    countryMap[c].views += r.views
    countryMap[c].revenue += r.revenue
  })
  const topCountries = Object.entries(countryMap)
    .map(([country, v]) => ({ country, ...v }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  // Top videos aggregation
  const videoMap: Record<string, { title: string; views: number; revenue: number; totalRpm: number; count: number }> = {}
  rows.filter((r) => r.videoId).forEach((r) => {
    const id = r.videoId!
    if (!videoMap[id]) videoMap[id] = { title: r.videoTitle || id, views: 0, revenue: 0, totalRpm: 0, count: 0 }
    videoMap[id].views += r.views
    videoMap[id].revenue += r.revenue
    videoMap[id].totalRpm += r.rpm
    videoMap[id].count++
  })
  const topVideos = Object.entries(videoMap)
    .map(([id, v]) => ({ id, title: v.title, views: v.views, revenue: v.revenue, rpm: v.count ? v.totalRpm / v.count : 0 }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  const dates = rows.map((r) => r.date).filter(Boolean).sort()

  return {
    rows,
    summary: {
      totalViews,
      totalRevenue,
      totalWatchHours,
      avgRpm,
      avgCtr,
      topCountries,
      topVideos,
      dateRange: { start: dates[0] || '', end: dates[dates.length - 1] || '' },
    },
  }
}
