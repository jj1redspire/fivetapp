import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-[#111827] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#10B981]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-4">Get Started</p>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-5">
          Your Competitor Is Collecting Reviews{' '}
          <span className="text-[#10B981]">Right Now.</span>
        </h2>
        <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
          Every day without a system is a day they pull further ahead. Start your free trial in 2 minutes.
        </p>

        <Link href="/signup" className="inline-block btn-green font-bold text-base px-10 py-5 rounded-xl mb-5">
          Start Free Trial →
        </Link>

        <p className="text-sm text-white/40">No credit card required · 14-day free trial · Cancel anytime</p>
      </div>
    </section>
  )
}
