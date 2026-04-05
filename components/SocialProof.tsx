const CASES = [
  { emoji: '🦷', biz: 'Dental Office', result: 'From 14 reviews to 62 in 3 months', metric: '4.4× growth' },
  { emoji: '🔧', biz: 'Auto Shop', result: '23% more calls after hitting 50 reviews', metric: '+23% calls' },
  { emoji: '🍽️', biz: 'Restaurant', result: 'Review response rate jumped from 2% to 38%', metric: '19× engagement' },
  { emoji: '✂️', biz: 'Salon', result: 'Now the #1 rated salon in their zip code', metric: '#1 local rank' },
]

export default function SocialProof() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">Results</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] tracking-tight">
            Built for Businesses Like Yours
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CASES.map(({ emoji, biz, result, metric }) => (
            <div key={biz} className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-6 card-lift">
              <div className="text-3xl mb-4">{emoji}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2">{biz}</div>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-4">&ldquo;{result}&rdquo;</p>
              <div className="inline-block bg-[#ECFDF5] text-[#059669] text-xs font-bold px-3 py-1 rounded-full border border-[#D1FAE5]">
                {metric}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#9CA3AF] mt-6">
          Results shown are projected based on industry benchmarks. Individual results vary.
        </p>
      </div>
    </section>
  )
}
