import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Glow orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.1) 0%, transparent 70%)',
          filter: 'blur(1px)',
        }}
      />

      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-4">Get Started</p>
        <h2
          className="font-display font-extrabold text-white tracking-tight leading-tight mb-5"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
        >
          Your Competitor Is Collecting Reviews{' '}
          <span className="text-[#10B981] text-glow">Right Now.</span>
        </h2>
        <p
          className="text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.45)' }}
        >
          Every day without a system is a day they pull further ahead. Start your free trial in 2 minutes.
        </p>

        <Link
          href="/signup"
          className="btn-neon inline-block font-bold text-base px-10 py-5 rounded-xl mb-5"
        >
          Start Free Trial →
        </Link>

        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>
          No credit card required · 14-day free trial · Cancel anytime
        </p>
      </div>
    </section>
  )
}
