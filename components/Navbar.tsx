'use client'
import { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{
        background: 'rgba(10,10,10,0.88)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Logo size="md" />

        {/* Desktop — minimal, no clutter */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#how-it-works" className="text-white/50 hover:text-white transition-colors">How It Works</a>
          <a href="#pricing"      className="text-white/50 hover:text-white transition-colors">Pricing</a>
          <Link
            href="/signup"
            className="btn-neon text-sm font-bold px-5 py-2.5 rounded-xl ml-2"
          >
            Start Free Trial
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          aria-label="Menu"
        >
          <div className={`w-5 h-0.5 bg-white/70 transition-all mb-1.5 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-0.5 bg-white/70 transition-all mb-1.5 ${open ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-white/70 transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-5 py-5 flex flex-col gap-4"
          style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <a href="#how-it-works" onClick={() => setOpen(false)} className="text-sm text-white/60 py-2">How It Works</a>
          <a href="#pricing"      onClick={() => setOpen(false)} className="text-sm text-white/60 py-2">Pricing</a>
          <Link href="/signup" className="btn-neon text-center text-sm font-bold px-5 py-3.5 rounded-xl">
            Start Free Trial
          </Link>
        </div>
      )}
    </nav>
  )
}
