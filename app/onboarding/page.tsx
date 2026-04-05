'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Logo from '@/components/Logo'

type Step = 1 | 2 | 3

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [profileUrl, setProfileUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [error, setError] = useState('')

  async function handleUrlSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!profileUrl.includes('google') && !profileUrl.includes('goo.gl')) {
      setError('Please enter a valid Google Business Profile or Google Maps URL.')
      return
    }
    setError('')
    setStep(2)
  }

  async function generateQR() {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ googleProfileUrl: profileUrl }),
      })

      const data = await res.json()
      if (data.error) throw new Error(data.error)

      setQrDataUrl(data.qrDataUrl)
      setStep(3)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate QR code')
    } finally {
      setLoading(false)
    }
  }

  function downloadQR() {
    const link = document.createElement('a')
    link.href = qrDataUrl
    link.download = 'fivetapp-qr-code.png'
    link.click()
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] flex flex-col">
      <div className="p-5 md:p-8"><Logo size="md" /></div>

      <div className="flex-1 flex items-center justify-center px-5 pb-16">
        <div className="w-full max-w-lg">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8 justify-center">
            {([1, 2, 3] as Step[]).map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step >= s ? 'bg-[#10B981] text-white' : 'bg-[#E5E7EB] text-[#9CA3AF]'}`}>{s}</div>
                {s < 3 && <div className={`w-10 h-0.5 transition-all ${step > s ? 'bg-[#10B981]' : 'bg-[#E5E7EB]'}`} />}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-lg p-8">
            {step === 1 && (
              <div>
                <h1 className="font-display text-2xl font-bold text-[#111827] mb-1">Enter your Google Business URL</h1>
                <p className="text-sm text-[#4B5563] mb-6">Paste your Google Business Profile URL. You can find it by searching your business on Google Maps and copying the URL from the address bar.</p>
                <form onSubmit={handleUrlSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4B5563] uppercase tracking-widest mb-1.5">
                      Google Business Profile URL
                    </label>
                    <input
                      type="url"
                      value={profileUrl}
                      onChange={e => setProfileUrl(e.target.value)}
                      placeholder="https://maps.google.com/maps/place/..."
                      required
                      className="w-full border border-[#E5E7EB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-all"
                    />
                  </div>
                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>
                  )}
                  <button type="submit" className="btn-green w-full font-bold py-3.5 rounded-xl text-sm">
                    Continue →
                  </button>
                </form>
                <div className="mt-5 p-4 bg-[#ECFDF5] border border-[#D1FAE5] rounded-xl">
                  <p className="text-xs text-[#059669] font-semibold mb-1">How to find your Google Business URL:</p>
                  <p className="text-xs text-[#4B5563]">Search your business name on Google Maps → Click on your listing → Copy the URL from your browser&apos;s address bar.</p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h1 className="font-display text-2xl font-bold text-[#111827] mb-1">Confirm your review link</h1>
                <p className="text-sm text-[#4B5563] mb-6">We&apos;ll use this URL to send customers directly to your Google review form.</p>
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 mb-5">
                  <p className="text-xs text-[#9CA3AF] font-semibold uppercase tracking-widest mb-1">Your URL</p>
                  <p className="text-sm text-[#111827] break-all">{profileUrl}</p>
                </div>
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 mb-4">{error}</div>
                )}
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost flex-1 font-semibold py-3 rounded-xl text-sm">
                    ← Back
                  </button>
                  <button
                    onClick={generateQR}
                    disabled={loading}
                    className="btn-green flex-1 font-bold py-3 rounded-xl text-sm disabled:opacity-60"
                  >
                    {loading ? 'Generating QR…' : 'Generate My QR Code →'}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] flex items-center justify-center text-2xl mx-auto mb-4">🎉</div>
                <h1 className="font-display text-2xl font-bold text-[#111827] mb-1">Your QR code is ready!</h1>
                <p className="text-sm text-[#4B5563] mb-6">Print it and place it wherever customers are happiest — counter, table, receipt.</p>
                {qrDataUrl && (
                  <div className="flex justify-center mb-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={qrDataUrl} alt="Your FiveTapp QR Code" className="w-48 h-48 rounded-xl border border-[#E5E7EB] p-2 shadow-sm" />
                  </div>
                )}
                <div className="flex flex-col gap-3">
                  <button onClick={downloadQR} className="btn-green w-full font-bold py-3.5 rounded-xl text-sm">
                    ⬇ Download QR Code (PNG)
                  </button>
                  <button onClick={() => router.push('/dashboard')} className="btn-ghost w-full font-semibold py-3.5 rounded-xl text-sm">
                    Go to Dashboard →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
