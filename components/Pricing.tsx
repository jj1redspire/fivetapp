import Link from 'next/link'

const FEATURES = [
  'Unlimited QR codes per location',
  'Branded customer review page',
  'Scan & click analytics dashboard',
  'Email notifications for new reviews',
  'Printable QR stickers (PDF download)',
  'Direct Google review link generation',
  '14-day free trial included',
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-[#F9FAFB]">
      <div className="max-w-2xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">Pricing</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] tracking-tight">
            One Plan. No Surprises.
          </h2>
        </div>

        {/* Pricing card */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl shadow-[#111827]/8 p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#10B981]" />

          {/* Popular badge */}
          <div className="absolute top-5 right-5">
            <span className="bg-[#ECFDF5] text-[#059669] text-xs font-bold px-3 py-1 rounded-full border border-[#D1FAE5]">
              Most Popular
            </span>
          </div>

          <div className="mb-7">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2">Per Location</div>
            <div className="flex items-end gap-1">
              <span className="font-display text-6xl font-extrabold text-[#111827] tracking-tight">$19</span>
              <span className="text-[#9CA3AF] text-lg pb-2">/month</span>
            </div>
            <p className="text-sm text-[#4B5563] mt-2">
              Start with a 14-day free trial. No credit card commitment until you&apos;re convinced.
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-3 text-sm text-[#4B5563]">
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#10B981] text-xs font-bold">✓</span>
                </span>
                {f}
              </li>
            ))}
          </ul>

          <Link href="/signup" className="btn-green block text-center font-bold text-base px-8 py-4 rounded-xl">
            Start Your Free Trial →
          </Link>

          <p className="text-center text-xs text-[#9CA3AF] mt-4">
            No contracts. Cancel anytime. Less than the cost of one missed customer.
          </p>
        </div>

        {/* Comparison callout */}
        <div className="mt-8 bg-[#ECFDF5] border border-[#D1FAE5] rounded-xl p-5 text-center">
          <p className="text-sm text-[#4B5563] leading-relaxed">
            <span className="font-bold text-[#111827]">Most review management tools charge $200–400/month.</span>
            {' '}FiveTapp does the one thing that matters — getting reviews — for{' '}
            <span className="font-bold text-[#059669]">$19</span>.
          </p>
        </div>
      </div>
    </section>
  )
}
