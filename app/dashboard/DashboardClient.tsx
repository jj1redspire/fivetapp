'use client'
import Link from 'next/link'
import Logo from '@/components/Logo'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

type Business = {
  id: string
  name: string
  email: string
  google_review_url: string | null
  qr_code_url: string | null
  subscription_status: string
}

type Event = {
  event_type: string
  created_at: string
}

export default function DashboardClient({
  business,
  scans,
  clicks,
  conversionRate,
  recentEvents,
}: {
  business: Business
  scans: number
  clicks: number
  conversionRate: number
  recentEvents: Event[]
}) {
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  async function handlePortal() {
    const res = await fetch('/api/portal', { method: 'POST' })
    const { url } = await res.json()
    if (url) window.location.href = url
  }

  const statusColor =
    business.subscription_status === 'active'
      ? 'bg-[#ECFDF5] text-[#059669] border-[#D1FAE5]'
      : business.subscription_status === 'trialing'
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : 'bg-red-50 text-red-600 border-red-200'

  const reviewPageUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://fivetapp.com'}/r/${business.id}`

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold px-3 py-1.5 rounded-full border capitalize ${statusColor}`}>
              {business.subscription_status}
            </span>
            <button
              onClick={handleLogout}
              className="text-xs text-[#9CA3AF] hover:text-[#111827] transition-colors font-medium"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-[#111827]">{business.name}</h1>
          <p className="text-sm text-[#9CA3AF]">Review dashboard · Last 30 days</p>
        </div>

        {/* Stat cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Scans', value: scans.toString(), sub: 'Last 30 days', icon: '📱' },
            { label: 'Review Clicks', value: clicks.toString(), sub: 'Last 30 days', icon: '⭐' },
            { label: 'Conversion Rate', value: `${conversionRate}%`, sub: 'Scans → clicks', icon: '📈' },
          ].map(({ label, value, sub, icon }) => (
            <div key={label} className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-[#9CA3AF] font-medium">{label}</span>
                <span className="text-lg">{icon}</span>
              </div>
              <div className="font-display text-3xl font-extrabold text-[#111827] mb-0.5">{value}</div>
              <div className="text-xs text-[#9CA3AF]">{sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* QR Code card */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm">
            <h2 className="text-sm font-bold text-[#111827] mb-4">Your QR Code</h2>
            {business.qr_code_url ? (
              <div className="flex flex-col items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={business.qr_code_url}
                  alt="QR Code"
                  className="w-36 h-36 rounded-lg border border-[#E5E7EB] p-1"
                />
                <a
                  href={business.qr_code_url}
                  download="fivetapp-qr.png"
                  className="btn-green w-full text-center font-semibold text-sm py-2.5 rounded-lg"
                >
                  ⬇ Download QR
                </a>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-[#9CA3AF] mb-3">No QR code yet</p>
                <Link href="/onboarding" className="btn-green text-sm font-semibold px-4 py-2 rounded-lg">
                  Complete Setup →
                </Link>
              </div>
            )}
          </div>

          {/* Review link + activity */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm lg:col-span-2">
            <h2 className="text-sm font-bold text-[#111827] mb-4">Review Page Link</h2>
            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-3 py-2.5 mb-3 flex items-center justify-between gap-2">
              <span className="text-sm text-[#4B5563] truncate">{reviewPageUrl}</span>
              <button
                onClick={() => navigator.clipboard.writeText(reviewPageUrl)}
                className="text-xs font-semibold text-[#10B981] hover:text-[#059669] flex-shrink-0 transition-colors"
              >
                Copy
              </button>
            </div>
            <p className="text-xs text-[#9CA3AF] mb-5">
              Share this link directly via text, email, or social media.
            </p>

            {/* Activity feed */}
            <h3 className="text-sm font-bold text-[#111827] mb-3">Recent Activity</h3>
            {recentEvents.length === 0 ? (
              <p className="text-sm text-[#9CA3AF]">
                No activity yet. Print your QR code to start collecting reviews!
              </p>
            ) : (
              <div className="space-y-2">
                {recentEvents.map((event, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="text-base">
                      {event.event_type === 'click' ? '⭐' : '📱'}
                    </span>
                    <span className="text-[#4B5563] font-medium">
                      {event.event_type === 'click' ? 'Review click' : 'QR scan'}
                    </span>
                    <span className="text-[#9CA3AF] text-xs ml-auto">
                      {new Date(event.created_at).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Billing */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-[#111827]">Subscription</div>
            <div className="text-xs text-[#9CA3AF] capitalize">
              {business.subscription_status} · $19/month
            </div>
          </div>
          <button
            onClick={handlePortal}
            className="btn-ghost text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Manage Billing
          </button>
        </div>
      </main>
    </div>
  )
}
