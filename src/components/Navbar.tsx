'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from './ui/Button'
import { Badge } from './ui/Badge'

interface Props {
  user?: { email: string } | null
  plan?: string
}

export function Navbar({ user, plan }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: 'rgba(10,11,15,0.85)', backdropFilter: 'blur(12px)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <span className="font-bold text-sm tracking-tight" style={{ color: 'var(--text-primary)' }}>CreatorPulse</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6">
          {[['Features', '#features'], ['Pricing', '/pricing'], ['Docs', '#']].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="text-sm transition-colors hover:text-slate-200"
              style={{ color: 'var(--text-muted)' }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {plan && plan !== 'free' && (
                <Badge variant={plan === 'agency' ? 'yellow' : 'purple'}>
                  {plan.charAt(0).toUpperCase() + plan.slice(1)}
                </Badge>
              )}
              <Link href="/dashboard">
                <Button size="sm">Dashboard</Button>
              </Link>
              <Link href="/api/auth/signout">
                <Button size="sm" variant="ghost">Sign out</Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button size="sm" variant="ghost">Sign in</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Get started free</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
