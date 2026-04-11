export default function DashboardPreview() {
  const data = [8,12,7,15,19,14,22,18,25,20,28,24,19,30,27,22,35,32,28,38,35,41,37,45,42,38,47,50,46,52]
  const max = Math.max(...data)
  const min = Math.min(...data)
  const W = 400, H = 80
  const points = data.map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - min) / (max - min)) * H}`).join(' ')
  const area = `0,${H} ${points} ${W},${H}`

  return (
    <section
      id="features"
      className="py-24 md:py-32 bg-[#0a0a0a]"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">The Dashboard</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
            Know Exactly What&apos;s Working
          </h2>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.4)' }}>Simple analytics. No enterprise bloat.</p>
        </div>

        {/* Dashboard mockup */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: '#111',
            border: '1px solid rgba(16,185,129,0.2)',
            boxShadow: '0 0 60px rgba(16,185,129,0.05)',
          }}
        >
          {/* Header */}
          <div
            className="px-6 py-4 flex items-center justify-between"
            style={{ background: '#0d0d0d', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(16,185,129,0.12)' }}
              >
                <span className="text-sm">⭐</span>
              </div>
              <div>
                <div className="text-sm font-bold text-white">Sunrise Dental</div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Active · Trial ends in 9 days</div>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div
                className="flex items-center gap-1.5 text-xs text-[#10B981] font-semibold px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-neon" />
                Live
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Total Scans',      value: '247', trend: '+12%' },
                { label: 'Reviews Generated', value: '89',  trend: '+18%' },
                { label: 'Conversion Rate',   value: '36%', trend: '+4%' },
              ].map(({ label, value, trend }) => (
                <div
                  key={label}
                  className="rounded-xl p-4"
                  style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="text-xs font-medium mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
                  <div className="font-display text-3xl font-extrabold text-white mb-0.5">{value}</div>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981' }}
                  >
                    {trend}
                  </span>
                </div>
              ))}
            </div>

            {/* Chart + Activity */}
            <div className="grid lg:grid-cols-5 gap-4">
              <div
                className="lg:col-span-3 rounded-xl p-4"
                style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-bold text-white">Review Growth</div>
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    <span className="inline-block w-2.5 h-0.5 bg-[#10B981] rounded" /> Reviews
                  </span>
                </div>
                <svg viewBox={`0 0 ${W} ${H + 10}`} className="w-full h-20" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#10B981" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon points={area} fill="url(#chartGrad)" />
                  <polyline points={points} fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex justify-between mt-1">
                  {['Jun 1','Jun 10','Jun 20','Jun 30'].map(l => (
                    <span key={l} className="text-[9px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{l}</span>
                  ))}
                </div>
              </div>

              <div
                className="lg:col-span-2 rounded-xl p-4"
                style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="text-sm font-bold text-white mb-4">Recent Activity</div>
                <div className="space-y-3">
                  {[
                    { label: 'Review click', time: '2 mins ago',  icon: '⭐' },
                    { label: 'QR scanned',   time: '8 mins ago',  icon: '📱' },
                    { label: 'Review click', time: '15 mins ago', icon: '⭐' },
                    { label: 'QR scanned',   time: '22 mins ago', icon: '📱' },
                    { label: 'QR scanned',   time: '41 mins ago', icon: '📱' },
                  ].map(({ label, time, icon }, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                        style={{ background: 'rgba(255,255,255,0.04)' }}
                      >
                        {icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white">{label}</div>
                        <div className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{time}</div>
                      </div>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0 glow-green-sm" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
