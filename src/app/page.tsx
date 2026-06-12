import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/Button'

const features = [
  { icon: '📈', title: 'Revenue Intelligence', desc: 'Track estimated revenue, RPM, and CPM trends with beautiful area charts.' },
  { icon: '🌍', title: 'Country Breakdown', desc: 'See exactly which markets drive your revenue with interactive horizontal bar charts.' },
  { icon: '✦', title: 'AI Executive Summaries', desc: 'GPT-4o analyzes your data and writes actionable growth recommendations.' },
  { icon: '📄', title: 'PDF Reports', desc: 'Download premium branded reports to share with sponsors or your team.' },
  { icon: '🎬', title: 'Top Videos Ranking', desc: 'Instantly see which videos are driving the most revenue and views.' },
  { icon: '⚡', title: 'Instant Analysis', desc: 'Upload any YouTube Analytics CSV export and get insights in seconds.' },
]

const testimonials = [
  { name: 'Sarah K.', handle: '@sarahcreates', text: 'CreatorPulse transformed how I present my channel stats to sponsors. The PDF reports are 🔥', avatar: 'SK' },
  { name: 'Marcus L.', handle: '@techwithluca', text: 'Finally a tool that makes YouTube analytics actually understandable. The AI summaries save me hours.', avatar: 'ML' },
  { name: 'Priya R.', handle: '@priyareviews', text: 'The country breakdown alone is worth the Pro subscription. I discovered 40% of my revenue comes from one country!', avatar: 'PR' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-20 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, #6366f1 0%, transparent 70%)' }} />

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8 border"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
            Now with GPT-4o Executive Summaries
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
            YouTube Analytics
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #6366f1, #a78bfa)' }}>
              Made Beautiful
            </span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10" style={{ color: 'var(--text-secondary)' }}>
            Upload your YouTube Analytics CSV export and get stunning charts, AI-powered insights,
            and downloadable PDF reports — in seconds.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup"><Button size="lg">Start for free →</Button></Link>
            <Link href="/demo"><Button size="lg" variant="secondary">View live demo</Button></Link>
          </div>
          <p className="text-xs mt-4" style={{ color: 'var(--text-muted)' }}>No credit card required · Free plan includes 3 uploads/month</p>
        </div>

        {/* Dashboard mockup */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="rounded-2xl border overflow-hidden shadow-2xl shadow-indigo-500/10"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}>
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-amber-500/60" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
              <div className="flex-1 mx-4 rounded-md text-xs px-3 py-1" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                app.creatorpulse.io/dashboard
              </div>
            </div>
            <div className="p-6 grid grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue', value: '$12,483', cls: 'text-indigo-400' },
                { label: 'Total Views', value: '2.4M', cls: 'text-emerald-400' },
                { label: 'Watch Hours', value: '156K', cls: 'text-amber-400' },
                { label: 'Avg RPM', value: '$5.18', cls: 'text-blue-400' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                  <p className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
                  <p className={`text-2xl font-bold ${s.cls}`}>{s.value}</p>
                </div>
              ))}
              <div className="col-span-2 rounded-xl p-4 h-32 flex flex-col justify-between" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Revenue Trend</p>
                <div className="flex items-end gap-1 h-16">
                  {[30, 45, 28, 60, 72, 55, 80, 65, 90, 75, 95, 88].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm bg-indigo-500 opacity-70" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="col-span-2 rounded-xl p-4 h-32 flex flex-col justify-between" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Views Trend</p>
                <div className="flex items-end gap-1 h-16">
                  {[50, 65, 48, 70, 55, 75, 60, 85, 70, 90, 80, 95].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm bg-emerald-500 opacity-70" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Everything you need to understand your channel</h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>From raw CSV exports to executive-ready reports in seconds.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl p-6 border hover:border-indigo-500/30 transition-all"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12" style={{ color: 'var(--text-primary)' }}>Loved by creators</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl p-6 border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.handle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Ready to understand your channel?</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>Join thousands of creators getting smarter insights from their YouTube Analytics.</p>
          <Link href="/signup"><Button size="lg">Start free — no credit card needed</Button></Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 px-4" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>CreatorPulse</span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>© {new Date().getFullYear()} CreatorPulse. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map((l) => (
              <Link key={l} href="#" className="text-xs hover:text-slate-300 transition-colors" style={{ color: 'var(--text-muted)' }}>{l}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
