'use client'
import { useState, useEffect } from 'react'

const STEPS = [
  {
    n: '01',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12" y2="18" strokeWidth="3" />
      </svg>
    ),
    title: 'Scan',
    desc: 'Customer scans your QR code. Takes one second.',
  },
  {
    n: '02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: 'Tap',
    desc: 'One button. Straight to your Google review form.',
  },
  {
    n: '03',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: 'Review Posted',
    desc: 'Review flows in automatically. Ranking climbs.',
  },
]

export default function HowItWorks() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % 3), 3000)
    return () => clearInterval(t)
  }, [])

  return (
    <section
      id="how-it-works"
      className="py-24 md:py-32"
      style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">How It Works</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Three Taps. That&apos;s All.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => {
            const isActive = active === i
            return (
              <div
                key={step.n}
                onClick={() => setActive(i)}
                className="relative rounded-2xl p-7 cursor-pointer transition-all duration-300"
                style={{
                  background: '#111111',
                  border: isActive
                    ? '1px solid rgba(16,185,129,0.5)'
                    : '1px solid rgba(255,255,255,0.07)',
                  boxShadow: isActive
                    ? '0 0 30px rgba(16,185,129,0.1), 0 0 0 0 transparent'
                    : 'none',
                }}
              >
                {/* Top accent bar */}
                {isActive && (
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                    style={{ background: '#10B981', boxShadow: '0 0 10px rgba(16,185,129,0.8)' }}
                  />
                )}

                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors"
                    style={{
                      background: isActive ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.04)',
                      color: isActive ? '#10B981' : 'rgba(255,255,255,0.25)',
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="font-display font-extrabold text-3xl transition-colors"
                    style={{ color: isActive ? '#10B981' : 'rgba(255,255,255,0.1)' }}
                  >
                    {step.n}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  {step.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mt-10">
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: active === i ? 32 : 8,
                background: active === i ? '#10B981' : 'rgba(255,255,255,0.12)',
                boxShadow: active === i ? '0 0 8px rgba(16,185,129,0.6)' : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
