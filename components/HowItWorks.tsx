'use client'
import { useState, useEffect } from 'react'

const STEPS = [
  {
    n: '01',
    icon: '📱',
    title: 'Scan',
    desc: 'Customer scans your FiveTapp QR code at the counter, on a receipt, or on a table tent. Takes 1 second.',
  },
  {
    n: '02',
    icon: '⭐',
    title: 'Tap',
    desc: 'They land on your branded review page. One big button: "Leave a Review." Taps straight to your Google review form.',
  },
  {
    n: '03',
    icon: '📈',
    title: 'Grow',
    desc: 'Reviews flow in automatically. Your Google ranking climbs. More customers find you. Repeat.',
  },
]

export default function HowItWorks() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % 3), 3000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#F9FAFB]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">How It Works</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] tracking-tight">
            Three Taps. That&apos;s All It Takes.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              onClick={() => setActive(i)}
              className={`relative bg-white rounded-2xl border p-7 cursor-pointer transition-all duration-300 ${active === i ? 'border-[#10B981] shadow-xl shadow-[#10B981]/10' : 'border-[#E5E7EB] hover:border-[#10B981]/40'}`}
            >
              {active === i && <div className="absolute top-0 left-0 right-0 h-1 bg-[#10B981] rounded-t-2xl" />}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-colors ${active === i ? 'bg-[#ECFDF5]' : 'bg-[#F9FAFB]'}`}>
                  {step.icon}
                </div>
                <span className={`font-display font-extrabold text-2xl transition-colors ${active === i ? 'text-[#10B981]' : 'text-[#E5E7EB]'}`}>
                  {step.n}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#111827] mb-2">{step.title}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Step indicators */}
        <div className="flex justify-center gap-2">
          {STEPS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${active === i ? 'w-8 bg-[#10B981]' : 'w-2 bg-[#E5E7EB]'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
