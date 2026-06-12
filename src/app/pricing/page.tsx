import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/Button'
import { PLANS } from '@/lib/stripe'

const planOrder = ['free', 'pro', 'agency'] as const

export default function PricingPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Simple, transparent pricing</h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Start free. Upgrade when you need more power.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {planOrder.map((key) => {
            const plan = PLANS[key]
            const isPro = key === 'pro'
            return (
              <div
                key={key}
                className={`rounded-2xl border p-8 flex flex-col relative ${isPro ? 'glow-accent' : ''}`}
                style={{
                  background: isPro ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                  borderColor: isPro ? '#6366f1' : 'var(--border)',
                }}
              >
                {isPro && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
                  </div>
                )}

                <div className="mb-6">
                  <h2 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{plan.name}</h2>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>${plan.price}</span>
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href={key === 'free' ? '/signup' : `/api/stripe/create-checkout?plan=${key}`}>
                  <Button
                    variant={isPro ? 'primary' : 'secondary'}
                    className="w-full justify-center"
                  >
                    {key === 'free' ? 'Start free' : `Get ${plan.name}`}
                  </Button>
                </Link>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            All plans include SSL encryption, GDPR-compliant data handling, and 99.9% uptime SLA.
            <br />
            Cancel anytime. No questions asked.
          </p>
        </div>
      </div>
    </div>
  )
}
