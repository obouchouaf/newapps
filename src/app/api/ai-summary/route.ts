import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { formatCurrency, formatNumber } from '@/lib/utils'

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const { summary } = await req.json()

    const prompt = `You are a YouTube channel growth analyst. Analyze this channel's performance data and write a concise, insightful executive summary (3-4 paragraphs). Focus on key trends, revenue performance, audience growth, and actionable recommendations. Be specific with numbers.

Channel Data:
- Total Views: ${formatNumber(summary.totalViews)}
- Total Revenue: ${formatCurrency(summary.totalRevenue)}
- Total Watch Hours: ${formatNumber(summary.totalWatchHours)}
- Average RPM: ${formatCurrency(summary.avgRpm)}
- Average CTR: ${summary.avgCtr.toFixed(2)}%
- Date Range: ${summary.dateRange.start} to ${summary.dateRange.end}
- Top Countries: ${summary.topCountries.slice(0, 3).map((c: any) => `${c.country} (${formatNumber(c.views)} views)`).join(', ')}
- Top Video: ${summary.topVideos[0]?.title || 'N/A'} (${formatNumber(summary.topVideos[0]?.views || 0)} views)

Write the executive summary now:`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 600,
      temperature: 0.7,
    })

    return NextResponse.json({ summary: completion.choices[0].message.content })
  } catch (error: any) {
    console.error('AI summary error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
