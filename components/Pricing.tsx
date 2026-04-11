import Link from 'next/link'

const FEATURES = [
  'Unlimited QR codes per location',
  'Branded customer review page',
  'Scan & click analytics dashboard',
  'Email notifications for new reviews',
  'Printable QR stickers (PDF download)',
  'Direct Google review link generation',
  '14-day free trial — no card needed',
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 md:py-32 bg-[#0a0a0a]"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-2xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">Pricing</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            One Plan. No Surprises.
          </h2>
        </div>

        {/* Pricing card */}
        <div
          className="rounded-2xl p-8 md:p-10 relative overflow-hidden"
          style={{
            background: '#111111',
            border: '1px solid rgba(16,185,129,0.35)',
            boxShadow: '0 0 40px rgba(16,185,129,0.08), 0 0 80px rgba(16,185,129,0.04)',
          }}
        >
          {/* Top neon accent */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: 'linear-gradient(90deg, transparent, #10B981, transparent)', boxShadow: '0 0 12px rgba(16,185,129,0.8)' }}
          />

          <div className="mb-7">
            <div
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              Per Location
            </div>
            <div className="flex items-end gap-1">
              <span className="font-display text-6xl font-extrabold text-white tracking-tight">$19</span>
              <span className="text-lg pb-2" style={{ color: 'rgba(255,255,255,0.35)' }}>/month</span>
            </div>
            <p className="text-sm mt-2" style={{ color: 'rgba(255,255,255,0.45)' }}>
              14-day free trial. No credit card until you&apos;re convinced.
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(16,185,129,0.12)' }}
                >
                  <span className="text-[#10B981] text-xs font-bold">✓</span>
                </span>
                {f}
              </li>
            ))}
          </ul>

          <Link href="/signup" className="btn-neon block text-center font-bold text-base px-8 py-4 rounded-xl">
            Start Your Free Trial →
          </Link>

          <p
            className="text-center text-xs mt-4"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            No contracts. Cancel anytime. Less than the cost of one missed customer.
          </p>
        </div>

        {/* Comparison callout */}
        <div
          className="mt-8 rounded-xl p-5 text-center"
          style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.18)' }}
        >
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
            <span className="font-bold text-white">Most review tools charge $200–400/month.</span>
            {' '}FiveTapp does the one thing that matters for{' '}
            <span className="font-bold text-[#10B981]">$19</span>.
          </p>
        </div>
      </div>
    </section>
  )
}
