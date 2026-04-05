export default function Problem() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3">The Problem</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#111827] tracking-tight mb-5">
            You&apos;re Losing Reviews Every Day
          </h2>
          <p className="text-lg text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
            Your competitor down the street has 87 Google reviews. You have 12. Not because they&apos;re better — because they have a system and you don&apos;t. 68% of customers check reviews before walking through your door. Every missing review is a customer who chose someone else.
          </p>
        </div>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Without */}
          <div className="bg-[#F9FAFB] rounded-2xl border border-[#E5E7EB] p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#E5E7EB] flex items-center justify-center">
                <span className="text-lg">😓</span>
              </div>
              <div>
                <div className="text-xs text-[#9CA3AF] uppercase tracking-widest font-semibold">Before FiveTapp</div>
                <div className="font-display font-bold text-[#111827]">Your Business</div>
              </div>
            </div>

            <div className="flex items-center gap-1 mb-2">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5" viewBox="0 0 24 24" fill="#E5E7EB">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="text-sm text-[#9CA3AF] ml-1 font-medium">3.8</span>
            </div>
            <div className="text-[#9CA3AF] text-sm mb-4">12 reviews · Invisible online</div>

            <div className="space-y-2.5 text-sm text-[#9CA3AF]">
              {['Customers don\'t know you\'re great', 'You rely on word of mouth', 'Lost to competitors with more reviews', 'No system to collect feedback'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-red-400">✗</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* With */}
          <div className="bg-white rounded-2xl border-2 border-[#10B981]/30 p-7 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#10B981] rounded-t-2xl" />
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] flex items-center justify-center">
                <span className="text-lg">🏆</span>
              </div>
              <div>
                <div className="text-xs text-[#10B981] uppercase tracking-widest font-semibold">With FiveTapp</div>
                <div className="font-display font-bold text-[#111827]">Competing Business</div>
              </div>
            </div>

            <div className="flex items-center gap-1 mb-2">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5" viewBox="0 0 24 24" fill="#10B981">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="text-sm text-[#111827] ml-1 font-bold">4.9</span>
            </div>
            <div className="text-[#4B5563] text-sm font-semibold mb-4">87 reviews · Dominates local search</div>

            <div className="space-y-2.5 text-sm text-[#4B5563]">
              {['Customers trust you before they visit', 'Steady flow of new reviews', 'Outranks competitors on Google Maps', 'System runs automatically'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-[#10B981] font-bold">✓</span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
