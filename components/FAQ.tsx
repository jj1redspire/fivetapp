'use client'
import { useState } from 'react'

const FAQS = [
  { q: 'How does FiveTapp work?', a: 'You get a unique QR code that links to your branded FiveTapp review page. Customers scan it, land on a clean page with your business name, and tap one button to go directly to your Google review form. We track every scan and click so you know exactly how it\'s performing.' },
  { q: 'Do I need any special equipment?', a: 'No. Just print the QR code. Works with any smartphone. Put it on a counter card, receipt, table tent, business card — anywhere your happy customers are.' },
  { q: 'How long does setup take?', a: 'Under 2 minutes. Sign up, enter your business name and Google Business Profile URL, and your QR code is ready to download and print.' },
  { q: 'Can my customers see that I\'m using FiveTapp?', a: 'The review page shows YOUR business name prominently. The "Powered by FiveTapp" attribution is small and unobtrusive. Everything branded to your business.' },
  { q: 'What if I have multiple locations?', a: 'Each location gets its own QR code, branded review page, and analytics. Plans are $19/month per location — simple and predictable.' },
  { q: 'Can I cancel anytime?', a: 'Yes. No contracts, no cancellation fees. Your subscription ends at the end of the billing period. No questions asked.' },
  { q: 'How is this different from Podium or Birdeye?', a: 'They charge $250–400/month for features most small businesses don\'t need. FiveTapp does the one thing that actually moves the needle: getting customers to leave Google reviews. For $19/month.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section
      className="py-24 md:py-32 bg-[#0a0a0a]"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-2xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">FAQ</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Questions? Answered.
          </h2>
        </div>

        <div className="space-y-2">
          {FAQS.map(({ q, a }, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden transition-all duration-200"
              style={{
                background: '#111',
                border: open === i
                  ? '1px solid rgba(16,185,129,0.3)'
                  : '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-semibold text-white text-sm pr-4">{q}</span>
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#10B981] transition-transform"
                  style={{
                    background: 'rgba(16,185,129,0.1)',
                    transform: open === i ? 'rotate(45deg)' : 'rotate(0)',
                  }}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
