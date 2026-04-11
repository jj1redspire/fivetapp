export default function Problem() {
  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">The Problem</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
            You&apos;re Losing Reviews Every Day
          </h2>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Your competitor down the street has 87 Google reviews. You have 12. Not because they&apos;re better — because they have a system and you don&apos;t. 68% of customers check reviews before walking through your door.
          </p>
        </div>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Without */}
          <div className="card-dark rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <span className="text-lg">😓</span>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest font-semibold" style={{ color: 'rgba(255,255,255,0.3)' }}>Before FiveTapp</div>
                <div className="font-display font-bold text-white">Your Business</div>
              </div>
            </div>

            <div className="flex items-center gap-1 mb-2">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5" viewBox="0 0 24 24" fill="rgba(255,255,255,0.1)">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="text-sm ml-1 font-medium" style={{ color: 'rgba(255,255,255,0.3)' }}>3.8</span>
            </div>
            <div className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>12 reviews · Invisible online</div>

            <div className="space-y-2.5">
              {[
                "Customers don't know you're great",
                'Rely on word of mouth only',
                'Lost to competitors with more reviews',
                'No system to collect feedback',
              ].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  <span className="text-red-400/70">✗</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* With */}
          <div className="card-neon rounded-2xl p-7 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#10B981]" />
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.12)' }}>
                <span className="text-lg">🏆</span>
              </div>
              <div>
                <div className="text-xs text-[#10B981] uppercase tracking-widest font-semibold">With FiveTapp</div>
                <div className="font-display font-bold text-white">Your Business</div>
              </div>
            </div>

            <div className="flex items-center gap-1 mb-2">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5" viewBox="0 0 24 24" fill="#10B981">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="text-sm ml-1 font-bold text-white">4.9</span>
            </div>
            <div className="text-sm font-semibold mb-4 text-white/70">87 reviews · Dominates local search</div>

            <div className="space-y-2.5">
              {[
                'Customers trust you before they visit',
                'Steady flow of new reviews',
                'Outranks competitors on Google Maps',
                'System runs automatically',
              ].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                  <span className="text-[#10B981] font-bold">✓</span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
