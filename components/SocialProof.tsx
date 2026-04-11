export default function SocialProof() {
  return (
    <section
      className="py-24 md:py-32"
      style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">Results</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            The Numbers Don&apos;t Lie
          </h2>
        </div>

        {/* Stats row */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {[
            { stat: '3×',     label: 'more reviews vs. businesses without a system',  sub: 'within 90 days' },
            { stat: '10 sec', label: 'average time from scan to review click',         sub: 'no friction, no drop-off' },
            { stat: '4.8★',   label: 'average rating for active FiveTapp businesses', sub: 'across all categories' },
          ].map(({ stat, label, sub }) => (
            <div
              key={stat}
              className="rounded-2xl p-7 text-center"
              style={{
                background: '#111',
                border: '1px solid rgba(16,185,129,0.2)',
              }}
            >
              <div
                className="font-display text-5xl font-extrabold text-[#10B981] text-glow mb-2"
              >
                {stat}
              </div>
              <div className="text-sm font-semibold text-white mb-1">{label}</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Testimonial slots — empty, ready for real quotes */}
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">What Customers Say</p>
          <h3 className="font-display text-2xl font-bold text-white mb-2">Real Businesses. Real Results.</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="rounded-2xl p-6"
              style={{
                background: '#111',
                border: '1px solid rgba(255,255,255,0.06)',
                minHeight: 160,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="rgba(16,185,129,0.25)">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <div
                className="h-4 rounded mb-3"
                style={{ background: 'rgba(255,255,255,0.04)', width: '85%' }}
              />
              <div
                className="h-4 rounded mb-3"
                style={{ background: 'rgba(255,255,255,0.04)', width: '70%' }}
              />
              <div
                className="h-4 rounded mb-5"
                style={{ background: 'rgba(255,255,255,0.04)', width: '55%' }}
              />
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                />
                <div>
                  <div className="h-2.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', width: 80 }} />
                  <div className="h-2 rounded mt-1" style={{ background: 'rgba(255,255,255,0.04)', width: 60 }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <p
          className="text-center text-xs mt-6"
          style={{ color: 'rgba(255,255,255,0.2)' }}
        >
          Stats based on industry benchmarks. Testimonials coming soon.
        </p>
      </div>
    </section>
  )
}
