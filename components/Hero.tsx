import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-[#FAFAF9] overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#10B981]/6 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — Copy */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#ECFDF5] border border-[#D1FAE5] rounded-full px-4 py-2 mb-7 animate-fade-up">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs font-semibold text-[#059669]">14-day free trial · No credit card required</span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-extrabold text-[#111827] tracking-tight leading-[1.08] mb-5 animate-fade-up animate-fade-up-d1">
              Your Customers Love You.{' '}
              <span className="text-[#10B981]">Let Them Say It.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#4B5563] leading-relaxed mb-8 max-w-lg animate-fade-up animate-fade-up-d2">
              FiveTapp turns happy customers into 5-star Google reviews. One QR code. Three taps. Reviews on autopilot.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-5 animate-fade-up animate-fade-up-d3">
              <Link href="/signup" className="btn-green font-bold text-base px-7 py-4 rounded-xl text-center">
                Start Free Trial →
              </Link>
              <a href="#how-it-works" className="btn-ghost font-semibold text-base px-7 py-4 rounded-xl text-center">
                See How It Works
              </a>
            </div>

            <p className="text-xs text-[#9CA3AF] animate-fade-up animate-fade-up-d4">
              14-day free trial · No credit card required · Cancel anytime
            </p>

            {/* Trust pills */}
            <div className="flex flex-wrap gap-2 mt-7 animate-fade-up animate-fade-up-d5">
              {['Setup in 2 minutes', '30-50% scan-to-review rate', 'No contract'].map((p) => (
                <span key={p} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] bg-[#ECFDF5] border border-[#D1FAE5] px-3 py-1.5 rounded-full">
                  <span className="text-[#10B981]">✓</span> {p}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Phone mockup */}
          <div className="flex justify-center lg:justify-end animate-fade-up animate-fade-up-d2">
            <PhoneMockup />
          </div>
        </div>
      </div>

      {/* Stat bar */}
      <div className="bg-[#ECFDF5] border-y border-[#D1FAE5] py-8">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { stat: '30–50%', label: 'of scans convert to reviews' },
              { stat: '10×', label: 'more effective than asking verbally' },
              { stat: '< 2 min', label: 'total setup time' },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="font-display text-3xl font-extrabold text-[#059669] mb-1">{stat}</div>
                <div className="text-sm text-[#4B5563]">{label}</div>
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
      <div className="absolute inset-4 rounded-[40px] bg-[#10B981]/12 blur-2xl" />

      {/* Phone frame */}
      <div className="relative w-[260px] bg-[#111827] rounded-[40px] p-2.5 shadow-2xl shadow-[#111827]/40">
        {/* Notch */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#111827] rounded-full z-10" />

        {/* Screen */}
        <div className="bg-white rounded-[30px] overflow-hidden min-h-[520px] flex flex-col">
          {/* Status bar */}
          <div className="bg-[#FAFAF9] px-5 pt-8 pb-3 flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#111827]">9:41</span>
            <div className="flex gap-1">
              <div className="w-3 h-1.5 bg-[#111827] rounded-sm" />
              <div className="w-1.5 h-1.5 bg-[#111827] rounded-full" />
            </div>
          </div>

          {/* Review page content */}
          <div className="flex-1 px-6 py-5 flex flex-col items-center text-center">
            {/* Business logo area */}
            <div className="w-16 h-16 rounded-2xl bg-[#ECFDF5] border border-[#D1FAE5] flex items-center justify-center mb-4">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <path d="M20 8l2.94 6.26 6.56.96-4.75 4.63 1.12 6.55L20 23.27l-5.87 3.13 1.12-6.55L10.5 15.22l6.56-.96L20 8z"
                  fill="#10B981" />
              </svg>
            </div>

            <h2 className="text-sm font-bold text-[#111827] mb-1">Sunrise Dental</h2>
            <p className="text-[10px] text-[#9CA3AF] mb-5">Share your experience</p>

            {/* Stars */}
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

            {/* CTA button */}
            <button className="w-full bg-[#10B981] text-white font-bold text-sm py-3.5 rounded-2xl shadow-lg shadow-[#10B981]/30 mb-3">
              Leave a Google Review ★★★★★
            </button>

            <p className="text-[9px] text-[#9CA3AF]">Powered by FiveTapp</p>
          </div>
        </div>
      </div>

      {/* Floating QR card */}
      <div className="absolute -left-8 top-1/3 bg-white rounded-2xl shadow-xl p-3 border border-[#E5E7EB] w-20">
        <div className="grid grid-cols-5 gap-0.5 mb-1.5">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-sm ${[0,1,2,3,4,5,9,10,15,20,21,22,23,24,19,14].includes(i) ? 'bg-[#111827]' : 'bg-[#F9FAFB]'}`} />
          ))}
        </div>
        <p className="text-[7px] text-[#9CA3AF] text-center">Scan me</p>
      </div>

      {/* Floating stat card */}
      <div className="absolute -right-6 bottom-16 bg-white rounded-2xl shadow-xl px-3 py-2.5 border border-[#E5E7EB]">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center">
            <span className="text-[8px]">⭐</span>
          </div>
          <div>
            <div className="text-[10px] font-bold text-[#111827]">+47 reviews</div>
            <div className="text-[8px] text-[#9CA3AF]">this month</div>
          </div>
        </div>
      </div>
    </div>
  )
}
