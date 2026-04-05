export default function DashboardPreview() {
  // 30-day fake data for chart
  const data = [8, 12, 7, 15, 19, 14, 22, 18, 25, 20, 28, 24, 19, 30, 27, 22, 35, 32, 28, 38, 35, 41, 37, 45, 42, 38, 47, 50, 46, 52]
  const max = Math.max(...data)
  const min = Math.min(...data)
  const h = 80
  const w = 400
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min)) * h}`).join(' ')
  const area = `0,${h} ${points} ${w},${h}`

  return (
    <section id="features" className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">The Dashboard</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] tracking-tight mb-3">
            Know Exactly What&apos;s Working
          </h2>
          <p className="text-lg text-[#4B5563]">Simple analytics. No enterprise bloat.</p>
        </div>

        {/* Dashboard mockup */}
        <div className="bg-[#F9FAFB] rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-2xl shadow-[#111827]/8">
          {/* Dashboard header */}
          <div className="bg-white border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#ECFDF5] flex items-center justify-center">
                <span className="text-sm">⭐</span>
              </div>
              <div>
                <div className="text-sm font-bold text-[#111827]">Sunrise Dental</div>
                <div className="text-xs text-[#9CA3AF]">Active · Trial ends in 9 days</div>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-[#10B981] bg-[#ECFDF5] border border-[#D1FAE5] px-3 py-1.5 rounded-full font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                Live tracking
              </div>
              <button className="text-xs font-semibold text-[#4B5563] border border-[#E5E7EB] bg-white px-3 py-1.5 rounded-lg hover:border-[#10B981]">
                Settings
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Stat cards */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Total Scans', value: '247', sub: 'This month', trend: '+12%', up: true },
                { label: 'Reviews Generated', value: '89', sub: 'This month', trend: '+18%', up: true },
                { label: 'Conversion Rate', value: '36%', sub: 'Scans → reviews', trend: '+4%', up: true },
              ].map(({ label, value, sub, trend, up }) => (
                <div key={label} className="bg-white rounded-xl border border-[#E5E7EB] p-4">
                  <div className="text-xs text-[#9CA3AF] font-medium mb-1">{label}</div>
                  <div className="font-display text-3xl font-extrabold text-[#111827] mb-0.5">{value}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#9CA3AF]">{sub}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${up ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-red-50 text-red-600'}`}>
                      {trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chart + Activity */}
            <div className="grid lg:grid-cols-5 gap-4">
              {/* Chart */}
              <div className="lg:col-span-3 bg-white rounded-xl border border-[#E5E7EB] p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-bold text-[#111827]">Review Growth</div>
                  <div className="flex gap-3 text-xs text-[#9CA3AF]">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-[#10B981] inline-block rounded" /> Reviews</span>
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <svg viewBox={`0 0 ${w} ${h + 10}`} className="w-full h-20" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <polygon points={area} fill="url(#chartGrad)" />
                    <polyline points={points} fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {/* X axis labels */}
                  <div className="flex justify-between mt-1">
                    {['Jun 1', 'Jun 10', 'Jun 20', 'Jun 30'].map(label => (
                      <span key={label} className="text-[9px] text-[#9CA3AF]">{label}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Activity feed */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-4">
                <div className="text-sm font-bold text-[#111827] mb-4">Recent Activity</div>
                <div className="space-y-3">
                  {[
                    { label: 'Review click', time: '2 mins ago', icon: '⭐' },
                    { label: 'QR scanned', time: '8 mins ago', icon: '📱' },
                    { label: 'Review click', time: '15 mins ago', icon: '⭐' },
                    { label: 'QR scanned', time: '22 mins ago', icon: '📱' },
                    { label: 'QR scanned', time: '41 mins ago', icon: '📱' },
                  ].map(({ label, time, icon }, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#F9FAFB] flex items-center justify-center text-sm flex-shrink-0">
                        {icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-[#111827]">{label}</div>
                        <div className="text-[10px] text-[#9CA3AF]">{time}</div>
                      </div>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0" />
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
