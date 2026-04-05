'use client'
import { useEffect } from 'react'

type Business = {
  id: string
  name: string
  google_review_url: string | null
}

export default function ReviewPageClient({ business }: { business: Business }) {
  useEffect(() => {
    // Track scan event on page load
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessId: business.id, eventType: 'scan' }),
    }).catch(() => {})
  }, [business.id])

  async function handleReviewClick() {
    // Track click event before redirect
    await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessId: business.id, eventType: 'click' }),
    }).catch(() => {})

    if (business.google_review_url) {
      window.location.href = business.google_review_url
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        {/* Business card */}
        <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-xl p-8 text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-2xl bg-[#ECFDF5] border border-[#D1FAE5] flex items-center justify-center mx-auto mb-5">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 4l4.9 10.5L36 16.1l-8 7.8 1.9 11L20 29.5 10.1 34.9 12 23.9 4 16.1l11.1-1.6L20 4z"
                fill="#10B981"
              />
            </svg>
          </div>

          {/* Business name */}
          <h1 className="font-display text-2xl font-bold text-[#111827] mb-1">{business.name}</h1>
          <p className="text-sm text-[#9CA3AF] mb-7">How was your experience?</p>

          {/* Star display */}
          <div className="flex gap-2 justify-center mb-8">
            {[1, 2, 3, 4, 5].map(i => (
              <svg key={i} className="w-10 h-10" viewBox="0 0 24 24" fill="#10B981">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={handleReviewClick}
            disabled={!business.google_review_url}
            className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-bold text-base py-5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#10B981]/30 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            Leave a Google Review ★★★★★
          </button>

          {!business.google_review_url && (
            <p className="text-xs text-red-500 mt-2">Review link not configured yet.</p>
          )}
        </div>

        {/* Powered by */}
        <p className="text-center text-xs text-[#9CA3AF] mt-5">
          Powered by{' '}
          <a href="https://fivetapp.com" className="text-[#10B981] font-medium hover:text-[#059669]">
            FiveTapp
          </a>
        </p>
      </div>
    </div>
  )
}
