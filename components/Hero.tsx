import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden">
      {/* Dark grid */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

      {/* Glow orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 700,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, transparent 70%)',
          filter: 'blur(1px)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Copy ── */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 animate-fade-up"
              style={{
                background: 'rgba(16,185,129,0.08)',
                border: '1px solid rgba(16,185,129,0.25)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#10B981] pulse-neon" />
              <span className="text-xs font-semibold text-[#10B981]">14-day free trial · No credit card required</span>
            </div>

            {/* Headline — Hormozi: lead with the pain */}
            <h1
              className="font-display font-extrabold tracking-tight leading-[1.06] mb-5 animate-fade-up animate-fade-up-d1"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', color: '#ffffff' }}
            >
              Your Competitors Have{' '}
              <span className="text-[#10B981] text-glow">3× More Reviews</span>
              {' '}Than You.
            </h1>

            {/* Subhead — tight, no paragraphs */}
            <p
              className="font-semibold text-xl mb-9 animate-fade-up animate-fade-up-d2"
              style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}
            >
              One QR code. One tap. Fixed in 10 seconds.
            </p>

            {/* Single CTA */}
            <div className="animate-fade-up animate-fade-up-d3">
              <Link
                href="/signup"
                className="btn-neon inline-block font-bold text-base px-9 py-4 rounded-xl"
              >
                Start Free Trial →
              </Link>
            </div>

            {/* Trust line */}
            <p
              className="mt-4 text-xs animate-fade-up animate-fade-up-d4"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              No credit card · Cancel anytime · Setup in under 2 minutes
            </p>
          </div>

          {/* ── Right: Phone mockup ── */}
          <div className="flex justify-center lg:justify-end animate-fade-up animate-fade-up-d2">
            <PhoneMockup />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="py-8"
        style={{ background: 'rgba(16,185,129,0.06)', borderTop: '1px solid rgba(16,185,129,0.18)', borderBottom: '1px solid rgba(16,185,129,0.18)' }}
      >
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { stat: '3×', label: 'more reviews than competitors' },
              { stat: '10 sec', label: 'average scan-to-review time' },
              { stat: '4.8★', label: 'average rating improvement' },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="font-display text-3xl font-extrabold text-[#10B981] text-glow mb-1">{stat}</div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneMockup() {
  return (
    <div className="relative">
      {/* Glow behind phone */}
      <div
        className="absolute pointer-events-none"
        style={{
          inset: '10px 20px',
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.25) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Phone frame */}
      <div
        className="relative w-[260px] rounded-[40px] p-2.5"
        style={{
          background: '#0d0d0d',
          boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
        }}
      >
        {/* Notch */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#0d0d0d] rounded-full z-10" />

        {/* Screen — keep light to show the review UX */}
        <div className="bg-white rounded-[30px] overflow-hidden min-h-[520px] flex flex-col">
          {/* Status bar */}
          <div className="bg-[#FAFAF9] px-5 pt-8 pb-3 flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#111827]">9:41</span>
            <div className="flex gap-1">
              <div className="w-3 h-1.5 bg-[#111827] rounded-sm" />
              <div className="w-1.5 h-1.5 bg-[#111827] rounded-full" />
            </div>
          </div>

          {/* Review page */}
          <div className="flex-1 px-6 py-5 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#ECFDF5] border border-[#D1FAE5] flex items-center justify-center mb-4">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <path d="M20 8l2.94 6.26 6.56.96-4.75 4.63 1.12 6.55L20 23.27l-5.87 3.13 1.12-6.55L10.5 15.22l6.56-.96L20 8z" fill="#10B981" />
              </svg>
            </div>

            <h2 className="text-sm font-bold text-[#111827] mb-1">Sunrise Dental</h2>
            <p className="text-[10px] text-[#9CA3AF] mb-5">Share your experience</p>

            <div className="flex gap-1 mb-5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-7 h-7" viewBox="0 0 24 24" fill="#10B981">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>

            <p className="text-xs text-[#4B5563] mb-6 leading-relaxed">
              How was your experience at<br /><strong>Sunrise Dental</strong>?
            </p>

            <button className="w-full bg-[#10B981] text-white font-bold text-sm py-3.5 rounded-2xl shadow-lg shadow-[#10B981]/30 mb-3">
              Leave a Google Review ★★★★★
            </button>

            <p className="text-[9px] text-[#9CA3AF]">Powered by FiveTapp</p>
          </div>
        </div>
      </div>

      {/* Floating QR card */}
      <div
        className="absolute -left-8 top-1/3 rounded-2xl p-3 w-20"
        style={{ background: '#111', border: '1px solid rgba(16,185,129,0.3)', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}
      >
        <div className="grid grid-cols-5 gap-0.5 mb-1.5">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-sm ${[0,1,2,3,4,5,9,10,15,20,21,22,23,24,19,14].includes(i) ? 'bg-[#10B981]' : 'bg-white/5'}`} />
          ))}
        </div>
        <p className="text-[7px] text-white/40 text-center">Scan me</p>
      </div>

      {/* Floating +review badge */}
      <div
        className="absolute -right-6 bottom-16 rounded-2xl px-3 py-2.5"
        style={{ background: '#111', border: '1px solid rgba(16,185,129,0.3)', boxShadow: '0 0 20px rgba(16,185,129,0.15)' }}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-[#10B981]/15 flex items-center justify-center">
            <span className="text-[8px]">⭐</span>
          </div>
          <div>
            <div className="text-[10px] font-bold text-white">+47 reviews</div>
            <div className="text-[8px] text-white/40">this month</div>
          </div>
        </div>
      </div>
    </div>
  )
}
