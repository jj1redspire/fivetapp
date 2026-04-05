import Link from 'next/link'
import Logo from '@/components/Logo'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] flex flex-col">
      <div className="p-5 md:p-8">
        <Logo size="md" />
      </div>
      <div className="flex-1 flex items-center justify-center px-5 pb-16">
        <div className="w-full max-w-lg text-center">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-12">
            <div className="text-4xl mb-4">📋</div>
            <h1 className="font-display text-2xl font-bold text-[#111827] mb-3">Privacy Policy</h1>
            <p className="text-[#4B5563] text-sm mb-6 leading-relaxed">
              Our full Privacy Policy is coming soon. FiveTapp collects only what&apos;s needed to run your review service — your business details, billing info, and anonymized scan analytics. We never sell your data.
            </p>
            <p className="text-xs text-[#9CA3AF] mb-6">
              Questions? Email us at{' '}
              <a href="mailto:hello@fivetapp.com" className="text-[#10B981] hover:text-[#059669]">
                hello@fivetapp.com
              </a>
            </p>
            <Link href="/" className="btn-ghost inline-block font-semibold text-sm px-6 py-3 rounded-xl">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
